import { useState } from "react";
import { CloudUpload, FileType, RefreshCw, X, Sun, Layers } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";

function App() {
  const [files, setFiles] = useState<
    { name: string; size: string; status: "pending" | "converting" | "done" }[]
  >([]);

  return (
    <div className="min-h-screen bg-[#060a14] text-slate-200 font-sans selection:bg-blue-500/30">
      {/* Navbar */}
      <nav className="flex items-center justify-between p-6 w-full max-w-7xl mx-auto">
        <div className="flex items-center gap-2 text-white">
          <Layers className="w-6 h-6" />
          <span className="text-xl font-semibold tracking-tight">
            Transform
          </span>
        </div>
        <button className="text-slate-400 hover:text-white transition-colors">
          <Sun className="w-5 h-5" />
        </button>
      </nav>

      <main className="flex flex-col items-center px-6 pt-16 pb-12 w-full max-w-4xl mx-auto space-y-12">
        <header className="text-center space-y-6 max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-semibold text-white tracking-tight">
            Conversor de Ficheiros Gratuito e Ilimitado
          </h1>
          <p className="text-slate-400 text-sm md:text-base leading-relaxed">
            Apresentamos o Format_Shift — a sua ferramenta online para conversão
            multimédia ilimitada e gratuita, toda processada{" "}
            <span className="text-blue-500 font-medium">
              localmente no seu dispositivo para maior privacidade e segurança
            </span>
            . Converta facilmente imagens, áudio e vídeos sem restrições. Comece
            a converter agora e simplifique o seu conteúdo sem esforço com o
            Format_Shift!
          </p>
        </header>

        {/* Dropzone */}
        <div className="w-full max-w-3xl">
          <div className="border border-dashed border-slate-700 rounded-2xl p-16 flex flex-col items-center justify-center text-center bg-[#0a0f1c]/50 hover:bg-[#0a0f1c] transition-colors cursor-pointer group">
            <CloudUpload
              className="w-12 h-12 text-white mb-6 group-hover:-translate-y-1 transition-transform duration-300"
              strokeWidth={1.5}
            />
            <h3 className="text-lg font-medium text-white">
              Clica, ou arrasta os teus ficheiros para aqui
            </h3>
          </div>
        </div>

        {files.length > 0 && (
          <div className="w-full max-w-3xl space-y-4 pt-8">
            <div className="grid gap-4">
              {files.map((file, i) => (
                <Card
                  key={i}
                  className="flex flex-row items-center p-4 gap-4 bg-[#0a0f1c] border-slate-800"
                >
                  <div className="bg-blue-500/10 p-3 rounded-md">
                    <FileType className="w-6 h-6 text-blue-400" />
                  </div>
                  <div className="flex-1 flex flex-col">
                    <span className="font-medium text-sm text-white">
                      {file.name}
                    </span>
                    <span className="text-xs text-slate-500">{file.size}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    {file.status === "done" ? (
                      <Badge
                        variant="default"
                        className="bg-green-500/20 text-green-400 hover:bg-green-500/30 border-0"
                      >
                        Concluído
                      </Badge>
                    ) : (
                      <Badge
                        variant="outline"
                        className="text-slate-400 border-slate-700 bg-transparent"
                      >
                        Pendente
                      </Badge>
                    )}
                    <button className="h-8 w-8 flex items-center justify-center rounded-md text-slate-500 hover:text-red-400 hover:bg-red-400/10 transition-colors">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </Card>
              ))}
            </div>

            <div className="flex justify-end pt-4">
              <Button
                size="lg"
                className="gap-2 font-medium bg-white text-black hover:bg-slate-200"
              >
                <RefreshCw className="w-4 h-4" />
                Converter Tudo
              </Button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
