# 🔍 Nmap Command Builder - Interactive Cheat Sheet
Transform complex Nmap commands into an intuitive visual experience! This interactive web application makes network reconnaissance accessible for cybersecurity professionals, students, and enthusiasts.

![License](https://img.shields.io/badge/License-Educational-blue.svg)
![Technology](https://img.shields.io/badge/Tech-HTML%2FCSS%2FJS-orange.svg)

&gt; **Transform Nmap mastery from memorization to intuition**

## 🌟 What Makes This Different?

Forget static cheat sheets! This interactive toolkit brings Nmap to life with:
- **Visual Command Building**: Point-and-click interface generates complex commands
- **Network Visualization**: See scanning scenarios play out in real-time  
- **Safety-First Design**: Built-in legal guidelines protect users
- **Professional Aesthetics**: Cyberpunk-inspired UI that's both beautiful and functional

## 🎯 Who Is This For?

| Role | Use Case |
|------|----------|
| 🛡️ **Penetration Testers** | Quick command generation during assessments |
| 🌐 **Network Admins** | Inventory and security auditing workflows |
| 🎓 **Security Students** | Hands-on Nmap learning without risk |
| 🏁 **CTF Players** | Rapid reconnaissance command creation |

## 🚀 Quick Start

1. **Open it**: clone the repo and open `index.html` in a browser, or serve the folder locally:
   ```bash
   git clone https://github.com/cybersissons/NmapCommandBuilder.git
   cd NmapCommandBuilder
   python3 -m http.server 8000   # then visit http://localhost:8000
   ```
   To host it, enable GitHub Pages (Settings → Pages → deploy from the `main` branch, root folder).
2. **Build Commands**: Select options, watch commands generate in real-time
3. **Practice Safely**: Use the network simulator to understand scanning techniques
4. **Learn Responsibly**: Review safety guidelines before real-world use

## ⚡ Interactive Features

### Command Builder
- **Configurable Options**: Scan types, timing templates, ports, NSE scripts, output formats and verbosity
- **Smart Defaults**: Pre-configured templates for common scenarios
- **Instant Feedback**: Real-time command preview with syntax highlighting
- **One-Click Copy**: Copy commands to clipboard with visual feedback

### Reference Database
- **21+ Commands**: From basic discovery to advanced evasion techniques
- **Smart Search**: Filter by category, difficulty, or keyword
- **Detailed Explanations**: Usage examples and security considerations
- **Difficulty Indicators**: Color-coded complexity levels

### Network Simulator
- **4 Scenarios**: Web server audit, network inventory, security assessment, stealth reconnaissance
- **Visual Topology**: Interactive network diagrams with real-time status updates
- **Simulated Output**: Realistic Nmap output for educational purposes
- **Step-by-Step Guidance**: Learn scanning methodology safely

## 🛡️ Safety & Legal

This tool emphasizes **responsible use**:

- ✅ **Built-in Checklists**: Authorization and scope verification
- ✅ **Legal Guidelines**: Comprehensive safety documentation  
- ✅ **Educational Focus**: Designed for learning environments
- ⚠️ **Real Warning**: Unauthorized scanning may be illegal

## 🛠️ Technical Implementation

### Frontend Technologies
- **HTML5/CSS3**: Semantic structure and responsive design
- **Tailwind CSS**: Utility-first styling framework
- **Vanilla JavaScript**: No framework dependencies, maximum performance

### Animation Libraries
- **Anime.js**: Smooth UI transitions and micro-interactions
- **Typed.js**: Typewriter effects for dynamic content
- **Splitting.js**: Advanced text animation capabilities
- **ECharts.js**: Interactive network topology visualization

### Design System
- **Cyberpunk Aesthetic**: Dark theme with neon accents
- **Glass Morphism**: Modern frosted glass effects
- **Responsive Grid**: Mobile-first design approach
- **Custom Particles**: Dynamic background animations

## 📈 Performance Optimizations

- **Efficient Animations**: Hardware-accelerated CSS transforms
- **Minimal Dependencies**: Carefully selected libraries
- **Mobile Optimized**: Touch-friendly interactions

## 🤝 Contributing

This is an educational demonstration project. For Nmap development, please contribute to the [official Nmap project](https://github.com/nmap/nmap).

## 📁 Project Structure

| File | Purpose |
|------|---------|
| `index.html` + `main.js` | Command builder |
| `reference.html` | Searchable command reference |
| `examples.html` | Network scan simulator |
| `safety.html` | Legal and safety guidance |
| `common.js` | Shared mobile menu, clipboard and HTML-escaping helpers |

## 📄 License

This educational project is provided as-is for learning purposes. Nmap is a trademark of Insecure.Com LLC.

---

**⚠️ Important**: This tool is for authorized security testing and educational purposes only. Always obtain proper permission before scanning networks.

