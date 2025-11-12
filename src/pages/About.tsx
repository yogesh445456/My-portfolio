import { motion } from "framer-motion";
import { Code, Palette, Rocket, Award } from "lucide-react";

const About = () => {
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

  return (
    <div className="min-h-screen pt-20">
      <section className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-8 gradient-text">
            About Me
          </h1>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground space-y-6 mb-12"
          >
            <p>
              I'm a passionate full-stack developer with a keen eye for design and a love for creating 
              immersive digital experiences. With over 5 years of experience in web development, 
              I specialize in React, Three.js, and modern web technologies.
            </p>
            
            <p>
              My journey in tech started with a curiosity about how websites work, which quickly evolved 
              into a passion for building them. I believe in the power of technology to solve real-world 
              problems and create meaningful connections.
            </p>
            
            <p>
              When I'm not coding, you'll find me exploring new technologies, contributing to open-source 
              projects, or sharing knowledge through technical writing and mentoring.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="p-6 rounded-lg bg-card border border-border hover:border-primary transition-colors"
              >
                <item.icon className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default About;
