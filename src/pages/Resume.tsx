import { motion } from "framer-motion";
import { Download, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";

const Resume = () => {
  const pdfPath = "/resume/yogesh-cv.pdf";

  const openPreview = () => {
    window.open(pdfPath, "_blank");
  };

  const downloadFile = () => {
    const link = document.createElement("a");
    link.href = pdfPath;
    link.download = "Yogesh CV.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen pt-20">
      <section className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-5xl mx-auto"
        >
          {/* Header */}
          <div className="mb-6 p-6 rounded-lg border border-border bg-gradient-to-r from-primary/20 via-primary/10 to-accent/10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-foreground">Yogesh's Resume</h1>
                <p className="text-sm text-muted-foreground">AI & Data Science Student | Full-Stack Developer</p>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" onClick={openPreview}>
                  <Eye className="mr-2" size={18} /> Preview Resume
                </Button>
                <Button className="glow-primary" onClick={downloadFile}>
                  <Download className="mr-2" size={18} /> Download PDF
            </Button>
          </div>
            </div>
            </div>

          {/* Embedded PDF */}
          <div className="rounded-lg border border-border overflow-hidden bg-card">
            <iframe
              src={`${pdfPath}#view=FitH`}
              title="Yogesh Resume"
              className="w-full h-[80vh]"
            />
            </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Resume;
