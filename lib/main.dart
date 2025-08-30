import 'package:flutter/material.dart';
import 'register_page.dart';
import 'verify_otp_page.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'OTP Registration',
      theme: ThemeData(primarySwatch: Colors.blue),
      initialRoute: '/',
      routes: {
        '/': (context) => const RegisterPage(),
        '/verifyOtp': (context) {
          final args = ModalRoute.of(context)!.settings.arguments as Map<String, dynamic>;
          return VerifyOtpPage(userData: args);
        },
        '/home': (context) => const Scaffold(
              body: Center(child: Text('Welcome! OTP Verified.')),
            ),
      },
    );
  }
}
