import 'dart:io';

import 'package:file_picker/file_picker.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:webview_flutter/webview_flutter.dart';
import 'package:webview_flutter_android/webview_flutter_android.dart';

/// The hosted website this app displays. Change this ONE line if the site moves.
/// Website updates show up in the app automatically; no new APK needed.
const String kSiteUrl = 'https://crpa-mu.vercel.app/';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  runApp(const PigeonApp());
}

class PigeonApp extends StatelessWidget {
  const PigeonApp({super.key});

  @override
  Widget build(BuildContext context) => MaterialApp(
        title: 'CNRPA Pigeon Racing',
        debugShowCheckedModeBanner: false,
        theme: ThemeData(colorSchemeSeed: const Color(0xFF667EEA)),
        home: const WebShell(),
      );
}

class WebShell extends StatefulWidget {
  const WebShell({super.key});

  @override
  State<WebShell> createState() => _WebShellState();
}

class _WebShellState extends State<WebShell> {
  late final WebViewController _controller;
  int _progress = 0;
  bool _failed = false;

  @override
  void initState() {
    super.initState();
    _controller = WebViewController()
      ..setJavaScriptMode(JavaScriptMode.unrestricted)
      ..setNavigationDelegate(NavigationDelegate(
        onProgress: (p) => setState(() => _progress = p),
        onPageStarted: (_) => setState(() => _failed = false),
        onWebResourceError: (e) {
          if (e.isForMainFrame ?? true) setState(() => _failed = true);
        },
      ))
      ..loadRequest(Uri.parse(kSiteUrl));

    // Lets the site's <input type="file"> work (used by "Import TXT").
    final platform = _controller.platform;
    if (platform is AndroidWebViewController) {
      platform.setOnShowFileSelector(_pickFiles);
    }
  }

  Future<List<String>> _pickFiles(FileSelectorParams params) async {
    final file = await FilePicker.pickFile();
    final path = file?.path;
    return path == null ? [] : [File(path).uri.toString()];
  }

  @override
  Widget build(BuildContext context) {
    return PopScope(
      canPop: false,
      onPopInvokedWithResult: (didPop, _) async {
        if (didPop) return;
        if (await _controller.canGoBack()) {
          _controller.goBack();
        } else {
          SystemNavigator.pop();
        }
      },
      child: Scaffold(
        body: SafeArea(
          child: Stack(children: [
            if (!_failed) WebViewWidget(controller: _controller),
            if (_failed)
              Center(
                child: Column(mainAxisSize: MainAxisSize.min, children: [
                  const Icon(Icons.wifi_off, size: 56),
                  const SizedBox(height: 12),
                  const Text('Cannot reach the server.'),
                  const SizedBox(height: 12),
                  FilledButton(
                    onPressed: () {
                      setState(() => _failed = false);
                      _controller.loadRequest(Uri.parse(kSiteUrl));
                    },
                    child: const Text('Retry'),
                  ),
                ]),
              ),
            if (_progress < 100 && !_failed)
              LinearProgressIndicator(value: _progress / 100),
          ]),
        ),
      ),
    );
  }
}
