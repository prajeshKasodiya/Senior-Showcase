import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, CheckCircle } from "lucide-react";

const codeSnippets = {
  api: `class ApiService {
  final Dio _dio;
  
  ApiService(this._dio) {
    _dio.options.baseUrl = AppConfig.baseUrl;
    _dio.interceptors.add(AuthInterceptor());
  }

  Future<ApiResponse<T>> get<T>(
    String path, {
    Map<String, dynamic>? queryParameters,
  }) async {
    try {
      final response = await _dio.get(
        path, 
        queryParameters: queryParameters
      );
      return ApiResponse.success(response.data);
    } on DioException catch (e) {
      return ApiResponse.error(_handleError(e));
    }
  }
}`,
  state: `class JobController extends GetxController {
  final JobRepository _repository;
  final RxList<Job> activeJobs = <Job>[].obs;
  final RxBool isLoading = false.obs;

  JobController(this._repository);

  @override
  void onInit() {
    super.onInit();
    _connectWebSocket();
  }

  void _connectWebSocket() {
    _repository.jobStream.listen((newJob) {
      // Optimistic update
      activeJobs.insert(0, newJob);
      if (activeJobs.length > 50) {
        activeJobs.removeLast();
      }
    });
  }
}`,
  arch: `abstract class JobRepository {
  Stream<Job> get jobStream;
  Future<List<Job>> fetchHistory();
  Future<void> acceptJob(String jobId);
}

class JobRepositoryImpl implements JobRepository {
  final ApiService _api;
  final WebSocketService _ws;
  final LocalCache _cache;

  @override
  Stream<Job> get jobStream => _ws.stream
      .map((data) => JobModel.fromJson(data))
      .handleError((e) => _logger.log(e));
      
  // ... implementation details
}`
};

export function CodeShowcase() {
  const [activeTab, setActiveTab] = useState<keyof typeof codeSnippets>("api");
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(codeSnippets[activeTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const tabs = [
    { id: "api", label: "API Integration" },
    { id: "state", label: "State Management" },
    { id: "arch", label: "Clean Architecture" },
  ];

  return (
    <section className="py-24">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">
            Code Philosophy
          </h2>
          <p className="text-muted-foreground">Writing predictable, typed, and decoupled Dart code.</p>
        </div>

        <div className="glass-card rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
          {/* Editor Header */}
          <div className="bg-[#0A0F1E] px-4 pt-4 border-b border-white/5 flex items-end justify-between">
            <div className="flex gap-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-4 py-2 rounded-t-lg text-sm font-mono transition-colors ${
                    activeTab === tab.id 
                      ? "bg-[#0d1117] text-primary border-t border-x border-white/10 border-b border-b-[#0d1117] relative top-px" 
                      : "text-muted-foreground hover:bg-white/5 border-transparent"
                  }`}
                >
                  {tab.id}.dart
                </button>
              ))}
            </div>
            <button 
              onClick={handleCopy}
              className="mb-2 p-1.5 rounded hover:bg-white/10 text-muted-foreground transition-colors"
              title="Copy code"
            >
              {copied ? <CheckCircle size={16} className="text-green-400" /> : <Copy size={16} />}
            </button>
          </div>

          {/* Code Body */}
          <div className="bg-[#0d1117] p-6 text-sm font-mono overflow-x-auto min-h-[300px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <pre className="text-[#c9d1d9] leading-relaxed">
                  {/* Basic syntax highlighting simulation since we can't guarantee prism */}
                  {codeSnippets[activeTab].split('\n').map((line, i) => {
                    let formattedLine = line;
                    // Super basic naive regex for visual flair (not true parsing)
                    formattedLine = formattedLine.replace(/(class|final|return|try|catch|async|await|void|abstract|implements|super|@override)/g, '<span class="code-keyword">$1</span>');
                    formattedLine = formattedLine.replace(/(String|Map|dynamic|Future|List|Stream|bool|int)/g, '<span class="code-class">$1</span>');
                    formattedLine = formattedLine.replace(/(\w+)(?=\()/g, '<span class="code-function">$1</span>');
                    formattedLine = formattedLine.replace(/(\/\/.*)/g, '<span class="code-comment">$1</span>');

                    return (
                      <div key={i} className="flex">
                        <span className="w-8 shrink-0 text-[#484f58] select-none text-right pr-4">{i + 1}</span>
                        <span dangerouslySetInnerHTML={{ __html: formattedLine }} />
                      </div>
                    );
                  })}
                </pre>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
