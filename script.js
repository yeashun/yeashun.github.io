const projects = [
  {
    name: "Face_Detection",
    description: "人脸检测识别项目，体现了我在 AI Vision 与图像处理方向上的实践兴趣。",
    language: "Python",
    stars: 1,
    updated: "2025-11-01",
    url: "https://github.com/yeashun/Face_Detection",
    tags: ["AI Vision", "Computer Vision"]
  },
  {
    name: "The_Course_Design_of_Digital_Speech",
    description: "数字语音处理课程设计，连接了通信工程背景与语音信号分析的学习路径。",
    language: "MATLAB",
    stars: 1,
    updated: "2025-11-01",
    url: "https://github.com/yeashun/The_Course_Design_of_Digital_Speech",
    tags: ["Speech Processing", "Signal"]
  },
  {
    name: "Learn_pytorch",
    description: "围绕 PyTorch 的学习仓库，用来积累深度学习框架使用与实验代码。",
    language: "Python",
    stars: 0,
    updated: "2026-01-23",
    url: "https://github.com/yeashun/Learn_pytorch",
    tags: ["Deep Learning", "PyTorch"]
  },
  {
    name: "ntchat_code",
    description: "基于 ntchat 实现的简单微信机器人，是一个偏工程应用的小型自动化尝试。",
    language: "Automation",
    stars: 1,
    updated: "2025-11-01",
    url: "https://github.com/yeashun/ntchat_code",
    tags: ["Bot", "Automation"]
  },
  {
    name: "LeetCode-Book",
    description: "算法题解与笔面试练习内容，代表我对基础能力、数据结构与算法表达的长期积累。",
    language: "Algorithm Notes",
    stars: 0,
    updated: "2026-01-11",
    url: "https://github.com/yeashun/LeetCode-Book",
    tags: ["Algorithms", "Practice"]
  },
  {
    name: "yeashun",
    description: "GitHub Profile 仓库，用来整理和呈现个人简介入口，也是这个页面风格的延伸。",
    language: "Profile",
    stars: 0,
    updated: "2026-04-07",
    url: "https://github.com/yeashun/yeashun",
    tags: ["Profile", "Personal Brand"]
  }
];

const projectGrid = document.querySelector("#project-grid");

if (projectGrid) {
  projectGrid.innerHTML = projects
    .map((project) => {
      const badges = [project.language, `${project.stars} star${project.stars === 1 ? "" : "s"}`]
        .concat(project.tags)
        .map((item) => `<span class="badge">${item}</span>`)
        .join("");

      return `
        <article class="project-card reveal">
          <div class="project-top">
            <div>
              <h3 class="project-title">${project.name}</h3>
              <p class="project-desc">${project.description}</p>
            </div>
            <div class="project-badges">${badges}</div>
          </div>
          <div class="project-meta">
            <span class="project-updated">Updated ${project.updated}</span>
            <a class="project-link" href="${project.url}" target="_blank" rel="noreferrer">Open Repository</a>
          </div>
        </article>
      `;
    })
    .join("");
}

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15
    }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}
