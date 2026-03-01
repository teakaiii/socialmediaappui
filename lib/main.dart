import 'package:flutter/material.dart';
import 'theme/app_theme.dart';
import 'screens/ui_demo_screen.dart';

/// Main entry point for the Social Memories app (UI-only demo version)
void main() {
  runApp(const SocialMemoriesApp());
}

/// Root widget of the application
class SocialMemoriesApp extends StatelessWidget {
  const SocialMemoriesApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Social Memories - UI Demo',
      debugShowCheckedModeBanner: false,
      theme: AppTheme.lightTheme,
      home: const UIDemoScreen(),
    );
  }
}
