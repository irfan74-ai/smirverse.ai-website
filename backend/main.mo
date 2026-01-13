import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import OutCall "http-outcalls/outcall";
import Nat "mo:core/Nat";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  type Message = {
    id : Nat;
    sender : Sender;
    content : Text;
    timestamp : Int;
  };

  type Sender = {
    #user;
    #ai;
  };

  type ReasoningDepth = {
    #shallow;
    #moderate;
    #deep;
  };

  type CreativityLevel = {
    #conservative;
    #balanced;
    #creative;
  };

  type ConversationalStyle = {
    #formal;
    #casual;
    #friendly;
    #professional;
  };

  type AISettings = {
    reasoningDepth : ReasoningDepth;
    creativityLevel : CreativityLevel;
    conversationalStyle : ConversationalStyle;
  };

  type SharedChatSession = {
    sessionId : Text;
    messages : [Message];
    aiSettings : AISettings;
    lastActive : Int;
    userId : Principal;
  };

  type ChatSession = {
    sessionId : Text;
    messages : List.List<Message>;
    aiSettings : AISettings;
    lastActive : Int;
    userId : Principal;
  };

  type AnalyticsData = {
    messageCount : Nat;
    sessionDuration : Int;
    engagementScore : Nat;
    lastActive : Int;
  };

  public type UserProfile = {
    name : Text;
    email : ?Text;
    preferences : ?AISettings;
  };

  type GuestSession = {
    messageCount : Nat;
    startTime : Int;
  };

  let sessions = Map.empty<Text, ChatSession>();
  let analytics = Map.empty<Text, AnalyticsData>();
  let userProfiles = Map.empty<Principal, UserProfile>();
  let guestSessions = Map.empty<Principal, GuestSession>();

  let defaultSettings : AISettings = {
    reasoningDepth = #moderate;
    creativityLevel = #balanced;
    conversationalStyle = #friendly;
  };

  let GUEST_MESSAGE_LIMIT : Nat = 10;
  let GUEST_SESSION_DURATION : Int = 3600;

  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  func checkGuestLimits(caller : Principal) : Bool {
    let role = AccessControl.getUserRole(accessControlState, caller);
    switch (role) {
      case (#guest) {
        switch (guestSessions.get(caller)) {
          case (null) {
            let newGuestSession : GuestSession = {
              messageCount = 0;
              startTime = 0;
            };
            guestSessions.add(caller, newGuestSession);
            true;
          };
          case (?guestSession) {
            if (guestSession.messageCount >= GUEST_MESSAGE_LIMIT) {
              false;
            } else {
              true;
            };
          };
        };
      };
      case (_) { true };
    };
  };

  func incrementGuestMessageCount(caller : Principal) {
    let role = AccessControl.getUserRole(accessControlState, caller);
    if (role == #guest) {
      switch (guestSessions.get(caller)) {
        case (?guestSession) {
          let updated = {
            guestSession with messageCount = guestSession.messageCount + 1;
          };
          guestSessions.add(caller, updated);
        };
        case (null) {};
      };
    };
  };

  func createSession(userId : Principal, sessionId : Text) : ChatSession {
    {
      sessionId;
      messages = List.empty<Message>();
      aiSettings = defaultSettings;
      lastActive = 0;
      userId;
    };
  };

  func addMessageToSession(session : ChatSession, message : Message) : ChatSession {
    session.messages.add(message);
    {
      session with messages = session.messages;
    };
  };

  func updateSessionSettings(session : ChatSession, settings : AISettings) : ChatSession {
    { session with aiSettings = settings };
  };

  func toSharedChatSession(session : ChatSession) : SharedChatSession {
    {
      sessionId = session.sessionId;
      messages = session.messages.toArray();
      aiSettings = session.aiSettings;
      lastActive = session.lastActive;
      userId = session.userId;
    };
  };

  func updateAnalytics(sessionId : Text, newMessageCount : Nat, newDuration : Int) {
    let existingData = analytics.get(sessionId);
    switch (existingData) {
      case (null) {
        let newData : AnalyticsData = {
          messageCount = newMessageCount;
          sessionDuration = newDuration;
          engagementScore = 0;
          lastActive = 0;
        };
        analytics.add(sessionId, newData);
      };
      case (?oldData) {
        let updatedData = {
          oldData with messageCount = newMessageCount;
          sessionDuration = newDuration;
        };
        analytics.add(sessionId, updatedData);
      };
    };
  };

  func canAccessSession(caller : Principal, session : ChatSession) : Bool {
    if (AccessControl.isAdmin(accessControlState, caller)) {
      return true;
    };
    Principal.equal(caller, session.userId);
  };

  // User Profile Management - Required by frontend
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Chat Session Management - Guests and users can create sessions
  public shared ({ caller }) func createChatSession(sessionId : Text) : async () {
    if (not checkGuestLimits(caller)) {
      Runtime.trap("Guest trial limit exceeded. Please register to continue.");
    };

    if (sessions.containsKey(sessionId)) { return };
    let newSession = createSession(caller, sessionId);
    sessions.add(sessionId, newSession);
    updateAnalytics(sessionId, 0, 0);
  };

  public query ({ caller }) func getSessionsForUser() : async [SharedChatSession] {
    let allSessions = sessions.values().toArray();
    let filtered = if (AccessControl.isAdmin(accessControlState, caller)) {
      allSessions;
    } else {
      allSessions.filter(func(session) { Principal.equal(session.userId, caller) });
    };
    filtered.map(toSharedChatSession);
  };

  // Message Management - Guests and users can add messages to their own sessions
  public shared ({ caller }) func addMessage(sessionId : Text, content : Text, sender : Sender) : async () {
    if (not checkGuestLimits(caller)) {
      Runtime.trap("Guest trial limit exceeded. Please register to continue.");
    };

    switch (sessions.get(sessionId)) {
      case (null) { Runtime.trap("Session not found") };
      case (?session) {
        if (not canAccessSession(caller, session)) {
          Runtime.trap("Unauthorized: Cannot access this session");
        };

        let message : Message = {
          id = session.messages.size();
          sender;
          content;
          timestamp = 0;
        };
        let updatedSession = addMessageToSession(session, message);
        sessions.add(sessionId, updatedSession);

        incrementGuestMessageCount(caller);

        let messageCount = updatedSession.messages.size();
        updateAnalytics(sessionId, messageCount, updatedSession.messages.size().toInt() * 5);
      };
    };
  };

  // Settings Management - Users can update their own session settings
  public shared ({ caller }) func updateSettings(sessionId : Text, settings : AISettings) : async () {
    switch (sessions.get(sessionId)) {
      case (null) { Runtime.trap("Session not found") };
      case (?session) {
        if (not canAccessSession(caller, session)) {
          Runtime.trap("Unauthorized: Cannot access this session");
        };

        let updatedSession = updateSessionSettings(session, settings);
        sessions.add(sessionId, updatedSession);
      };
    };
  };

  public query ({ caller }) func getMessages(sessionId : Text) : async [Message] {
    switch (sessions.get(sessionId)) {
      case (null) { [] };
      case (?session) {
        if (not canAccessSession(caller, session)) {
          Runtime.trap("Unauthorized: Cannot access this session");
        };
        session.messages.toArray();
      };
    };
  };

  public query ({ caller }) func getSettings(sessionId : Text) : async AISettings {
    switch (sessions.get(sessionId)) {
      case (null) { defaultSettings };
      case (?session) {
        if (not canAccessSession(caller, session)) {
          Runtime.trap("Unauthorized: Cannot access this session");
        };
        session.aiSettings;
      };
    };
  };

  // AI Response - Guests and users can get AI responses for their own sessions
  public shared ({ caller }) func getAIResponse(
    sessionId : Text,
    prompt : Text,
  ) : async Text {
    if (not checkGuestLimits(caller)) {
      Runtime.trap("Guest trial limit exceeded. Please register to continue.");
    };

    switch (sessions.get(sessionId)) {
      case (null) { Runtime.trap("Session not found") };
      case (?session) {
        if (not canAccessSession(caller, session)) {
          Runtime.trap("Unauthorized: Cannot access this session");
        };

        let apiResponse : Text = await OutCall.httpPostRequest(
          "https://your-ai-model-api.com/ai-endpoint",
          [ { name = "Content-Type"; value = "application/json" } ],
          prompt,
          transform,
        );
        await addMessage(sessionId, apiResponse, #ai);

        apiResponse;
      };
    };
  };

  // Admin-only functions
  public query ({ caller }) func getAllSessions() : async [SharedChatSession] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view all sessions");
    };
    sessions.values().toArray().map(toSharedChatSession);
  };

  public query ({ caller }) func getAllAnalytics() : async [(Text, AnalyticsData)] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view all analytics");
    };
    analytics.toArray();
  };

  // Analytics - Users can view their own analytics, admins can view any
  public query ({ caller }) func getAnalyticsForUser(userId : Principal) : async [(Text, AnalyticsData)] {
    if (caller != userId and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own analytics");
    };

    let filtered = analytics.entries().toArray().filter(
      func((sessionId, analyticsData)) {
        switch (sessions.get(sessionId)) {
          case (null) { false };
          case (?session) { Principal.equal(session.userId, userId) };
        };
      }
    );
    filtered;
  };

  // Search - Users can search their own messages, admins can search all
  public query ({ caller }) func searchMessages(searchTerm : Text) : async [Message] {
    var results : List.List<Message> = List.empty<Message>();

    for ((_, session) in sessions.entries()) {
      if (canAccessSession(caller, session)) {
        if (searchTerm.size() > 0) {
          let sessionResults = session.messages.filter(
            func(message) {
              message.content.toLower().contains(#text(searchTerm.toLower()));
            }
          );
          results.addAll(sessionResults.values());
        };
      };
    };

    results.toArray();
  };

  // Guest Session Info - Guests can view their own session info
  public query ({ caller }) func getGuestSessionInfo() : async ?GuestSession {
    let role = AccessControl.getUserRole(accessControlState, caller);
    if (role != #guest) {
      return null;
    };
    guestSessions.get(caller);
  };
};
