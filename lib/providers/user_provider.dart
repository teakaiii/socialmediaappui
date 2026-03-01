import 'package:flutter/foundation.dart';

/// Provider for managing user state and preferences (UI-only version)
class UserProvider extends ChangeNotifier {
  String _userName = 'Demo User';
  String _userId = 'demo_user';
  String? _userProfileImage;
  bool _isLoggedIn = true;

  // Getters
  String get userName => _userName;
  String get userId => _userId;
  String? get userProfileImage => _userProfileImage;
  bool get isLoggedIn => _isLoggedIn;

  /// Load user data (mock implementation)
  Future<void> loadUserData() async {
    // Mock data - always logged in as demo user
    _userName = 'Demo User';
    _userId = 'demo_user';
    _userProfileImage = null;
    _isLoggedIn = true;
    
    notifyListeners();
  }

  /// Update user name (mock implementation)
  Future<void> updateUserName(String newName) async {
    if (newName.trim().isEmpty) return;

    _userName = newName.trim();
    _userId = newName.trim().toLowerCase().replaceAll(' ', '_');
    
    notifyListeners();
  }

  /// Update user profile image (mock implementation)
  Future<void> updateUserProfileImage(String? imageUrl) async {
    _userProfileImage = imageUrl;
    notifyListeners();
  }

  /// Logout user (mock implementation - does nothing)
  Future<void> logout() async {
    // Mock implementation - stays logged in
    notifyListeners();
  }

  /// Login user (mock implementation - already logged in)
  Future<void> login(String userName) async {
    if (userName.trim().isEmpty) return;

    _userName = userName.trim();
    _userId = userName.trim().toLowerCase().replaceAll(' ', '_');
    _isLoggedIn = true;
    
    notifyListeners();
  }
}
