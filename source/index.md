---
title: Professional Profile
date: 2026-06-06 00:00:00
---

<header class="header">
  <div class="header-text">
    <h1 class="name">Jingqi Mei</h1>
    <p class="tagline">M.S. student in Electrical and Computer Engineering at Northeastern University, working on robot learning and hierarchical robot control.</p>
    <p class="contact"><a href="mailto:mei.jing@northeastern.edu">mei.jing@northeastern.edu</a></p>
    <div class="bio">
      <p>I am an M.S. student in Electrical and Computer Engineering at Northeastern University, concentrating in Computer Vision, Machine Learning, and Algorithms (CVMLA). I started the program in September 2026.</p>
      <p>My current work centers on robot learning. I am building <a href="#cerebel">Cerebel</a>, the middle layer of a hierarchical robot control system inspired by the brain–cerebellum–spinal cord organization of mammalian motor control. I plan to apply to Ph.D. programs in robotics.</p>
      <p>Before graduate school, I worked on embedded and perception systems for robotics competitions, including a real-time auto-aiming system and ROS2–STM32 communication. For my final-year project, I modeled a wheel-legged biped robot and designed its controller in simulation. My toolkit includes Python, C, PyTorch, ROS2, OpenCV, CUDA, Linux, NVIDIA Jetson, and STM32.</p>
    </div>
    <nav class="links">
      <a class="primary-link" href="/cv/">CV</a><a href="#projects">Projects</a><a href="#publications-reports">Reports</a><a href="https://github.com/AMwhisper" target="_blank" rel="noopener">GitHub</a>
    </nav>
  </div>
  <a class="avatar" href="/images/profile.jpg"><img src="/images/profile.jpg" width="600" height="600" alt="Portrait of Jingqi Mei"></a>
</header>

<section class="section">
  <h2>Research Interests</h2>
  <ul class="interest-list">
    <li>Robot learning</li>
    <li>Reinforcement learning</li>
    <li>Imitation learning</li>
    <li>Bio-inspired hierarchical robot control</li>
  </ul>
</section>

<section class="section">
  <h2>Education</h2>
  <div class="edu">
    <p class="edu-period">2026-2028</p>
    <h3>M.S. in Electrical and Computer Engineering</h3>
    <p>Computer Vision, Machine Learning, and Algorithms (CVMLA), Northeastern University (NEU)</p>
  </div>
  <div class="edu">
    <p class="edu-period">2022-2026</p>
    <h3>B.Eng. (Hons) in Electrical and Electronic Engineering, First Class Honours</h3>
    <p>Liverpool John Moores University (LJMU); dual degree from University of Shanghai for Science and Technology (USST)</p>
  </div>
</section>

<section id="projects" class="section">
  <h2>Projects</h2>
  <p class="section-note">Projects are grouped by stage: current research, preparation for robot learning research, and earlier engineering work from robotics competitions and coursework.</p>
  <h3 class="group-label">Current Research</h3>
  <article id="cerebel" class="pub">
    <figure class="pub-media" data-label="Cerebel"><a href="/images/projects/cerebel.png" target="_blank" rel="noopener" title="Open full-size diagram"><img loading="lazy" width="3200" height="2080" src="/images/projects/cerebel.png" alt="Cerebel system architecture: upper layer (multimodal foundation model), middle layer Cerebel (action generator, forward model, selection and correction), lower layer (robot-specific safety)"></a></figure>
    <div class="pub-body">
      <h4 class="pub-title">Cerebel <span class="status status-ongoing">Ongoing</span></h4>
      <p>Cerebel explores hierarchical robot control inspired by the mammalian motor system, where the cortex plans, the cerebellum and basal ganglia coordinate and select movements, and the spinal cord provides reflexes and protection. It is the middle layer of a three-level system in which each layer runs at its own rate and owns its own job.</p>
      <ul class="architecture">
        <li><strong>Upper layer</strong> — a multimodal foundation model that understands instructions, decomposes tasks, and interacts with people. It is swappable by design, so users can choose which model to use.</li>
        <li><strong>Middle layer: Cerebel</strong> — turns tasks and live sensing into motion, covering both navigation and motion control. An action generator proposes candidate actions, a forward model predicts their effect on the robot and its surroundings, and a selection stage commits to one option and corrects it as errors appear.</li>
        <li><strong>Lower layer</strong> — robot-specific safety that runs on the robot itself: hard limits, fast reflexes, and a map of what the hardware can do. Nothing above can switch it off.</li>
      </ul>
      <h5 class="pub-label">Progress, December 2026</h5>
      <ul class="progress">
        <li><strong>What works, in simulation:</strong> the upper and middle layers connect through fixed interfaces, and a language-conditioned diffusion policy serves as the first action generator. In the layouts it was trained on, it averages 86% success over 11 instructions (LIBERO-Goal, ground-truth object poses, 1,100 episodes). With GPT as the upper layer, three two-step tasks succeeded in 50, 49 and 25 of 50 episodes.</li>
        <li><strong>Open problem:</strong> moving the target object 5 cm, beyond the range seen in training, cuts success on three pick-and-place instructions from 82% to 24%; further tests indicate that the policy relies mainly on remembered positions. Adding generated demonstrations helped only in part (18 models, 102,294 episodes).</li>
        <li><strong>Next:</strong> the forward model and the selection stage, both still designs, starting with a middle layer that can judge whether its own actions succeeded.</li>
      </ul>
      <ul class="tech-tags">
        <li>Hierarchical Control</li>
        <li>Robot Learning</li>
        <li>Language-Conditioned Policies</li>
        <li>Diffusion Policy</li>
      </ul>
      <div class="pub-links">
        <a href="https://github.com/AMwhisper/cerebel" target="_blank" rel="noopener">GitHub</a>
      </div>
    </div>
  </article>
  <h3 class="group-label">Research Preparation</h3>
  <article id="diffusion-policy" class="pub">
    <figure class="pub-media" data-label="Push-T"><picture><source media="(prefers-reduced-motion: reduce)" srcset="/images/projects/pusht-rollout-still.png"><img loading="lazy" width="240" height="240" src="/images/projects/pusht-rollout.gif" alt="Successful Push-T rollout of the reproduced Diffusion Policy"></picture></figure>
    <div class="pub-body">
      <h4 class="pub-title">Diffusion Policy on Push-T <span class="status status-reproduction">Reproduction</span></h4>
      <p>A from-scratch reproduction of Diffusion Policy (Chi et al., RSS 2023) on the Push-T task with state observations, written to understand the method end to end. This is a reproduction of published work, not a new method.</p>
      <ul class="metrics">
        <li><strong>Success rate:</strong> ~80% over 50 evaluation episodes after 20k training steps (state-based Push-T)</li>
      </ul>
      <ul class="tech-tags">
        <li>Imitation Learning</li>
        <li>Diffusion Models</li>
        <li>PyTorch</li>
        <li>Push-T</li>
      </ul>
      <div class="pub-links">
        <a href="https://github.com/AMwhisper/mini_diffusion_policy" target="_blank" rel="noopener">GitHub</a>
        <a href="https://diffusion-policy.cs.columbia.edu/" target="_blank" rel="noopener">Original Paper</a>
      </div>
    </div>
  </article>
  <article id="fetch-rl" class="pub">
    <figure class="pub-media" data-label="Fetch RL"><picture><source media="(prefers-reduced-motion: reduce)" srcset="/images/projects/fetch-push-still.png"><img loading="lazy" width="320" height="320" src="/images/projects/fetch-push.gif" alt="Fetch arm performing the Push task"></picture></figure>
    <div class="pub-body">
      <h4 class="pub-title">Reinforcement Learning on Fetch Tasks <span class="status status-self-study">Self-study</span></h4>
      <p>Self-study exercises training a simulated Fetch robotic arm on goal-conditioned manipulation tasks (FetchReach and FetchPush) with SAC and TQC combined with Hindsight Experience Replay.</p>
      <ul class="tech-tags">
        <li>Reinforcement Learning</li>
        <li>SAC / TQC</li>
        <li>HER</li>
        <li>MuJoCo</li>
        <li>Stable-Baselines3</li>
      </ul>
      <div class="pub-links">
        <a href="https://github.com/AMwhisper/fetch_rl" target="_blank" rel="noopener">GitHub</a>
      </div>
    </div>
  </article>
  <h3 class="group-label">Early Engineering Projects</h3>
  <article id="robomaster-autoaim" class="pub">
    <figure class="pub-media" data-label="Auto-Aim"><!-- <img loading="lazy" src="/images/projects/autoaim.jpg" alt="RoboMaster auto-aiming system"> --></figure>
    <div class="pub-body">
      <h4 class="pub-title">RoboMaster Auto-Aiming System <span class="status status-completed">Completed</span></h4>
      <p>A real-time auto-aiming system for RoboMaster robots running on NVIDIA Jetson Orin Nano. It detects armor plates with YOLOv8, estimates pose with PnP, and applies ballistic compensation to produce yaw and pitch commands. Developed for the university team’s 2026 RoboMaster University League season.</p>
      <ul class="tech-tags">
        <li>Computer Vision</li>
        <li>YOLOv8</li>
        <li>TensorRT</li>
        <li>NVIDIA Jetson</li>
      </ul>
      <div class="pub-links">
        <a href="https://github.com/AMwhisper/Autoaim_2026" target="_blank" rel="noopener">GitHub</a>
      </div>
    </div>
  </article>
  <article id="biped-robot" class="pub">
    <figure class="pub-media" data-label="Wheel-Legged Biped"><!-- <img loading="lazy" src="/images/projects/biped-robot.jpg" alt="Wheel-legged biped robot"> --></figure>
    <div class="pub-body">
      <h4 class="pub-title">Wheel-Legged Biped Robot: Modeling and Control <span class="status status-completed">Completed</span></h4>
      <p>Modeling, control design, and simulation of a biped serial-leg robot with wheel actuation, covering forward kinematics, virtual model control, and an inverted-pendulum model with LQR balance control. Verified in Simscape Multibody simulation.</p>
      <ul class="tech-tags">
        <li>LQR</li>
        <li>Virtual Model Control</li>
        <li>MATLAB / Simscape</li>
      </ul>
      <div class="pub-links">
        <a href="https://github.com/AMwhisper/Biped_Serial_leg_Robot" target="_blank" rel="noopener">GitHub</a>
        <a href="/files/Biped_Serial_Leg_Robot.pdf" target="_blank" rel="noopener">Report (PDF)</a>
      </div>
    </div>
  </article>
  <article id="comm-node" class="pub">
    <figure class="pub-media" data-label="ROS2 ↔ STM32"><!-- <img loading="lazy" src="/images/projects/comm-node.png" alt="ROS2 to STM32 communication diagram"> --></figure>
    <div class="pub-body">
      <h4 class="pub-title">STM32–ROS2 Serial Communication Node <span class="status status-completed">Completed</span></h4>
      <p>A ROS2 node that links the auto-aiming system to the robot's embedded controller. It subscribes to targeting data, packs it with a custom protocol, and sends it to an STM32 over USART.</p>
      <ul class="tech-tags">
        <li>ROS2</li>
        <li>Serial Communication</li>
        <li>STM32</li>
        <li>Python</li>
      </ul>
      <div class="pub-links">
        <a href="https://github.com/AMwhisper/comm_node" target="_blank" rel="noopener">GitHub</a>
      </div>
    </div>
  </article>
  <p class="more">More repositories are available on <a href="https://github.com/AMwhisper?tab=repositories" target="_blank" rel="noopener">GitHub</a>.</p>
</section>

<section id="publications-reports" class="section">
  <h2>Publications & Reports</h2>
  <article class="pub">
    <figure class="pub-media" data-label="Report · PDF"></figure>
    <div class="pub-body">
      <h3 class="pub-title">Modeling and Control of a Biped Serial-Leg Robot with Wheel Actuation</h3>
      <p class="pub-meta">Engineering Project Final Report · 2026</p>
      <p>This report presents the modeling, control design, and simulation validation of a biped serial-leg robot with wheel actuation. The work includes forward kinematics, virtual model control, wheel-leg inverted pendulum modeling, LQR balance control, PID speed control, gain scheduling, and Simscape Multibody verification.</p>
      <div class="pub-links">
        <a href="/files/Biped_Serial_Leg_Robot.pdf" target="_blank" rel="noopener">Open Report PDF</a>
      </div>
    </div>
  </article>
</section>

<!-- <section class="professional-section profile-grid">
  <article>
    <h3>CV</h3>
    <p>Access CV and resume materials stored in public GitHub repositories.</p>
    <a href="/cv/">Open CV page</a>
  </article>
  <article>
    <h3>Projects</h3>
    <p>Browse public repositories, project descriptions, primary languages, and recent updates.</p>
    <a href="/projects/">Open projects page</a>
  </article>
  <article>
    <h3>Writing</h3>
    <p>Read technical notes, updates, and longer-form blog posts as the site develops.</p>
    <a href="/blog/">Open writing page</a>
  </article>
</section> -->
