import { motion } from "framer-motion";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { ArrowRight, Download, Github, Linkedin, Instagram, Mail, Code, Palette, Rocket, Award, Briefcase, ExternalLink, Send, Phone, MapPin, Eye } from "lucide-react";
import { ProfilePicture } from "@/components/ProfilePicture";
import { VideoModal } from "@/components/VideoModal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

interface ContactForm {
  name: string;
  email: string;
  message: string;
}

const Home = () => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactForm>();
  const { toast } = useToast();
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<{ src: string; title: string; poster?: string } | null>(null);

  const highlights = [
    {
      icon: Code,
      title: "Clean Code",
      description: "Writing maintainable, scalable code following best practices",
    },
    {
      icon: Palette,
      title: "Creative Design",
      description: "Crafting beautiful, user-centric interfaces that delight",
    },
    {
      icon: Rocket,
      title: "Performance",
      description: "Optimizing for speed and seamless user experiences",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Committed to delivering exceptional results every time",
    },
  ];

  const experience = [
    {
      title: "AI Research Intern",
      company: "Tech Innovations Inc.",
      period: "2023 - Present",
      description: "Working on cutting-edge AI projects including natural language processing and computer vision.",
      achievements: [
        "Developed ML models with 95% accuracy",
        "Improved data processing efficiency by 50%",
        "Published 2 research papers",
      ],
    },
    {
      title: "Data Science Student",
      company: "University Projects",
      period: "2022 - 2023",
      description: "Built data analysis projects and machine learning models for academic excellence.",
      achievements: [
        "Completed 10+ ML projects",
        "Analyzed large datasets",
        "Presented findings in university symposium",
      ],
    },
  ];

  const projects = [
    {
      title: "JOB FINDER",
      description: "End-to-end job finder demo with search and application flow.",
      tech: ["React", "TypeScript", "Vite"],
      video: "/videos/job-finder.mp4",
      thumbnail: "/videos/job-finder.mp4", // Video will be used as thumbnail
      poster: "/videos/job-finder.mp4",
    },
    {
      title: "GESTURE LEARN AI",
      description: "Sign language recognition demo powered by AI.",
      tech: ["Python", "AI/ML", "Computer Vision"],
      video: "/videos/gesture-learn-ai.mp4",
      thumbnail: "/videos/gesture-learn-ai.mp4", // Video will be used as thumbnail
      poster: "/videos/gesture-learn-ai.mp4",
    },
    {
      title: "IOT BASED DRIP IRRIGATION SYSTEM",
      description: "Smart irrigation system with IoT controls and monitoring.",
      tech: ["IoT", "Sensors", "Automation"],
      video: "/videos/smart-irrigation.mp4",
      thumbnail: "/videos/iot-thumbnail.jpeg",
      poster: "/videos/iot-thumbnail.jpeg",
    },
  ];

  const skillCategories = [
    {
      category: "AI & ML",
      skills: [
        { name: "Python", level: 95 },
        { name: "TensorFlow", level: 85 },
        { name: "PyTorch", level: 88 },
        { name: "Scikit-learn", level: 90 },
        { name: "NLP", level: 82 },
      ],
    },
    {
      category: "Data Science",
      skills: [
        { name: "Pandas", level: 92 },
        { name: "NumPy", level: 90 },
        { name: "Matplotlib", level: 88 },
        { name: "Seaborn", level: 85 },
        { name: "SQL", level: 80 },
      ],
    },
    {
      category: "Web Development",
      skills: [
        { name: "React", level: 85 },
        { name: "TypeScript", level: 80 },
        { name: "Node.js", level: 78 },
        { name: "MongoDB", level: 82 },
        { name: "API Integration", level: 88 },
      ],
    },
  ];

  const onSubmit = (data: ContactForm) => {
    console.log(data);
    toast({
      title: "Message Sent! ✨",
      description: "Thanks for reaching out! I'll get back to you soon.",
    });
    reset();
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1
              className="text-5xl md:text-7xl font-bold mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              Hi, I'm{" "}
              <span className="gradient-text">Yogesh</span>
            </motion.h1>
            
            <motion.p
              className="text-xl md:text-2xl text-muted-foreground mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              AI & Data Science Student
            </motion.p>
            
            <motion.p
              className="text-lg text-muted-foreground mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              Motivated student eager to apply classroom knowledge to real-world experiences, with a strong willingness
              to learn and contribute. Effective communicator with a collaborative mindset, ready to bring fresh
              perspectives and a strong work ethic to any team.
            </motion.p>

            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <Button size="lg" className="glow-primary" onClick={() => {
                const element = document.getElementById('contact');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}>
                  Get In Touch
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              
              <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                <Download className="mr-2" size={20} />
                Download Resume
              </Button>
            </motion.div>

            {/* Social Media Icons */}
            <motion.div
              className="flex gap-4 mt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
            >
              {[
                { icon: Linkedin, href: "https://www.linkedin.com/", color: "hover:text-blue-500" },
                { icon: Github, href: "https://github.com/yogesh445456", color: "hover:text-primary" },
                { icon: Instagram, href: "https://www.instagram.com/yogeshvs_jr__?igsh=MXB5d2l0dHFsb3UxMA==", color: "hover:text-pink-500" },
                { icon: Mail, href: "mailto:yogesh445456@gmail.com", color: "hover:text-red-500" },
              ].map(({ icon: Icon, href, color }, index) => (
                <motion.a
                  key={index}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-12 h-12 rounded-full bg-secondary/10 hover:bg-secondary/20 flex items-center justify-center transition-colors text-foreground ${color}`}
                  whileHover={{ scale: 1.1, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <ProfilePicture src="/yogesh.jpg.jpg" />
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex items-center container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto w-full"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-12 gradient-text text-center">
            About Me
          </h2>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground space-y-6 mb-16 max-w-3xl mx-auto"
          >
            <p>
              I'm a passionate AI & Data Science student with a keen eye for detail and a love for creating 
              intelligent solutions. With hands-on experience in machine learning, deep learning, and data analytics, 
              I specialize in Python, TensorFlow, and modern AI technologies.
            </p>
            
            <p>
              My journey in AI started with a curiosity about how machines learn, which quickly evolved 
              into a passion for building them. I believe in the power of technology to solve real-world 
              problems and create meaningful impact.
            </p>
            
            <p>
              When I'm not studying or coding, you'll find me exploring new AI techniques, contributing to 
              research projects, or sharing knowledge through technical writing and presentations.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="p-6 rounded-lg border border-border bg-card hover:border-primary transition-colors"
                >
                  <div className="w-12 h-12 mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="text-primary" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen flex items-center container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto w-full"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-12 gradient-text text-center">
            Featured Projects
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative overflow-hidden rounded-lg bg-card border border-border hover:border-primary transition-all duration-300"
              >
                <div className="aspect-video overflow-hidden relative group/thumbnail bg-black/20">
                  {(project as any).thumbnail && ((project as any).thumbnail.endsWith('.jpeg') || (project as any).thumbnail.endsWith('.jpg')) ? (
                    <img
                      src={(project as any).thumbnail}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  ) : (
                    <video
                      src={(project as any).thumbnail || project.video}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      muted
                      playsInline
                      onMouseEnter={(e) => (e.target as HTMLVideoElement).play()}
                      onMouseLeave={(e) => {
                        (e.target as HTMLVideoElement).pause();
                        (e.target as HTMLVideoElement).currentTime = 0;
                      }}
                    />
                  )}
                  {/* Play button overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/thumbnail:opacity-100 transition-opacity flex items-center justify-center cursor-pointer" onClick={() => setSelectedVideo({
                    src: project.video as string,
                    title: project.title,
                    poster: (project as any).poster
                  })}>
                    <div className="w-16 h-16 rounded-full bg-primary/80 backdrop-blur-sm flex items-center justify-center hover:bg-primary transition-colors">
                      <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-2xl font-semibold mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-4">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 text-sm bg-muted text-foreground rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex gap-4">
                    <Button size="sm" variant="outline" className="border-primary text-primary">
                      <Github className="mr-2" size={16} />
                      Code
                    </Button>
                    <Button 
                      size="sm" 
                      className="glow-primary"
                      onClick={() => setSelectedVideo({
                        src: project.video as string,
                        title: project.title,
                        poster: (project as any).poster
                      })}
                    >
                      <ExternalLink className="mr-2" size={16} />
                      Live Demo
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="min-h-screen flex items-center container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto w-full"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-12 gradient-text text-center">
            My Skills
          </h2>

          <div className="grid md:grid-cols-3 gap-12">
            {skillCategories.map((category, catIndex) => (
              <motion.div
                key={catIndex}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: catIndex * 0.2 }}
              >
                <h3 className="text-2xl font-semibold mb-6 text-primary">
                  {category.category}
                </h3>
                
                <div className="space-y-6">
                  {category.skills.map((skill, skillIndex) => (
                    <div
                      key={skillIndex}
                      onMouseEnter={() => setHoveredSkill(skill.name)}
                      onMouseLeave={() => setHoveredSkill(null)}
                    >
                      <div className="flex justify-between mb-2">
                        <span className="text-foreground">{skill.name}</span>
                        <motion.span
                          className="text-primary font-semibold"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: hoveredSkill === skill.name ? 1 : 0 }}
                        >
                          {skill.level}%
                        </motion.span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2.5 overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-primary via-secondary to-accent rounded-full"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: skillIndex * 0.1 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Resume Section (Embed PDF instead of experience/education) */}
      <section id="resume" className="min-h-screen flex items-center container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto w-full"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 gradient-text text-center">
            Resume
          </h2>
          <p className="text-center text-muted-foreground mb-8">Download my complete resume or view it online</p>

          <div className="flex justify-center gap-4 mb-8">
            <Button variant="outline" onClick={() => window.open('/resume/yogesh-cv.pdf','_blank')}>
              <Eye className="mr-2" size={18} /> Preview Resume
            </Button>
            <Button className="glow-primary" onClick={() => {
              const link = document.createElement('a');
              link.href = '/resume/yogesh-cv.pdf';
              link.download = 'Yogesh CV.pdf';
              document.body.appendChild(link);
              link.click();
              document.body.removeChild(link);
            }}>
              <Download className="mr-2" size={18} /> Download PDF
            </Button>
          </div>

          <div className="rounded-lg border border-border overflow-hidden bg-card">
            <iframe
              src={'/resume/yogesh-cv.pdf#view=FitH'}
              title="Yogesh Resume"
              className="w-full h-[80vh]"
            />
          </div>
        </motion.div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen flex items-center container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto w-full"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-12 gradient-text text-center">
            Get In Touch
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="text-3xl font-semibold mb-6">Let's Work Together</h3>
              
              <p className="text-lg text-muted-foreground mb-8">
                Have a project in mind or just want to chat? Feel free to reach out!
                I'm always open to discussing new projects, creative ideas, or opportunities.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Mail className="text-primary" size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="text-foreground">yogesh445456@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Phone className="text-primary" size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="text-foreground">+1 (555) 123-4567</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <MapPin className="text-primary" size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="text-foreground">San Francisco, CA</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                {[
                  { icon: Github, href: "https://github.com/yogesh445456", label: "GitHub" },
                  { icon: Linkedin, href: "https://www.linkedin.com/", label: "LinkedIn" },
                  { icon: Instagram, href: "https://www.instagram.com/yogeshvs_jr__?igsh=MXB5d2l0dHFsb3UxMA==", label: "Instagram" },
                ].map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -5 }}
                    className="w-12 h-12 rounded-full bg-card border border-border hover:border-primary flex items-center justify-center transition-colors"
                    aria-label={social.label}
                  >
                    <social.icon size={20} className="text-primary" />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                  <Input
                    placeholder="Your Name"
                    {...register("name", { required: "Name is required" })}
                    className={errors.name ? "border-destructive" : ""}
                  />
                  {errors.name && (
                    <p className="text-destructive text-sm mt-1">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <Input
                    type="email"
                    placeholder="Your Email"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Invalid email address",
                      },
                    })}
                    className={errors.email ? "border-destructive" : ""}
                  />
                  {errors.email && (
                    <p className="text-destructive text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <Textarea
                    placeholder="Your Message"
                    rows={6}
                    {...register("message", { required: "Message is required" })}
                    className={errors.message ? "border-destructive" : ""}
                  />
                  {errors.message && (
                    <p className="text-destructive text-sm mt-1">{errors.message.message}</p>
                  )}
                </div>

                <Button type="submit" size="lg" className="w-full glow-primary">
                  Send Message
                  <Send className="ml-2" size={18} />
                </Button>
              </form>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Video Modal */}
      {selectedVideo && (
        <VideoModal
          isOpen={!!selectedVideo}
          onClose={() => setSelectedVideo(null)}
          videoSrc={selectedVideo.src}
          title={selectedVideo.title}
          poster={selectedVideo.poster}
        />
      )}
    </div>
  );
};

export default Home;
