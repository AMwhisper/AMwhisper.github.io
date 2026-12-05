---
title: Projects
date: 2026-06-06 00:00:00
---

<p class="projects-intro">Projects are grouped by stage: current research, preparation for robot learning research, and earlier engineering work from robotics competitions and coursework.</p>

<section class="project-group">
  <h2>Current Research</h2>
  <article id="cerebel" class="project-card project-card-featured">
    <figure class="project-media"><!-- <a href="/images/projects/cerebel.png" data-fancybox="projects"><img loading="lazy" src="/images/projects/cerebel.png" alt="Cerebel system architecture"></a> --></figure>
    <div class="project-body">
      <div class="project-header">
        <h3>Cerebel</h3>
        <span class="status status-ongoing">Ongoing</span>
      </div>
      <p>Cerebel explores hierarchical robot control inspired by the brain–cerebellum–spinal cord organization of mammalian motor control. It is the middle layer of a three-level system and turns language instructions and sensor feedback into robot actions.</p>
      <ul class="architecture">
        <li><strong>High level</strong> — task understanding, task decomposition, and non-physical interaction. This layer can be served by existing large models, and users can choose which model to use.</li>
        <li><strong>Middle level: Cerebel</strong> — maps language instructions and sensor feedback to actions, covering both navigation and motion control.</li>
        <li><strong>Low level</strong> — the robot's low-level controllers execute the resulting commands.</li>
      </ul>
      <p>Current focus: integrating Diffusion Policy as one of the action generators in the middle layer, and designing a general interface between the layers.</p>
      <ul class="tech-tags">
        <li>Hierarchical Control</li>
        <li>Robot Learning</li>
        <li>Language-Conditioned Policies</li>
        <li>Diffusion Policy</li>
      </ul>
      <div class="project-links">
        <a href="https://github.com/AMwhisper/cerebel" target="_blank" rel="noopener">GitHub</a>
      </div>
    </div>
  </article>
</section>

<section class="project-group">
  <h2>Research Preparation</h2>
  <div class="projects-grid">
    <article id="diffusion-policy" class="project-card">
      <figure class="project-media"><!-- <a href="/images/projects/pusht-rollout.gif" data-fancybox="projects"><img loading="lazy" src="/images/projects/pusht-rollout.gif" alt="Push-T rollout of the reproduced Diffusion Policy"></a> --></figure>
      <div class="project-body">
        <div class="project-header">
          <h3>Diffusion Policy on Push-T</h3>
          <span class="status status-reproduction">Reproduction</span>
        </div>
        <p>A from-scratch reproduction of Diffusion Policy (Chi et al., RSS 2023) on the Push-T task with state observations, written to understand the method end to end. This is a reproduction of published work, not a new method.</p>
        <ul class="project-metrics"><!-- <li><strong>Success rate:</strong> TBD</li> --></ul>
        <ul class="tech-tags">
          <li>Imitation Learning</li>
          <li>Diffusion Models</li>
          <li>PyTorch</li>
          <li>Push-T</li>
        </ul>
        <div class="project-links">
          <a href="https://github.com/AMwhisper/mini_diffusion_policy" target="_blank" rel="noopener">GitHub</a>
          <a href="https://diffusion-policy.cs.columbia.edu/" target="_blank" rel="noopener">Original Paper</a>
        </div>
      </div>
    </article>
    <article id="fetch-rl" class="project-card">
      <figure class="project-media"><!-- <a href="/images/projects/fetch-push.gif" data-fancybox="projects"><img loading="lazy" src="/images/projects/fetch-push.gif" alt="Fetch arm performing the Push task"></a> --></figure>
      <div class="project-body">
        <div class="project-header">
          <h3>Reinforcement Learning on Fetch Tasks</h3>
          <span class="status status-self-study">Self-study</span>
        </div>
        <p>Self-study exercises training a simulated Fetch robotic arm on goal-conditioned manipulation tasks (FetchReach and FetchPush) with SAC and TQC combined with Hindsight Experience Replay.</p>
        <ul class="tech-tags">
          <li>Reinforcement Learning</li>
          <li>SAC / TQC</li>
          <li>HER</li>
          <li>MuJoCo</li>
          <li>Stable-Baselines3</li>
        </ul>
        <div class="project-links">
          <a href="https://github.com/AMwhisper/fetch_rl" target="_blank" rel="noopener">GitHub</a>
        </div>
      </div>
    </article>
  </div>
</section>

<section class="project-group">
  <h2>Early Engineering Projects</h2>
  <div class="projects-grid">
    <article id="robomaster-autoaim" class="project-card">
      <figure class="project-media"><!-- <a href="/images/projects/autoaim.jpg" data-fancybox="projects"><img loading="lazy" src="/images/projects/autoaim.jpg" alt="RoboMaster auto-aiming system"></a> --></figure>
      <div class="project-body">
        <div class="project-header">
          <h3>RoboMaster Auto-Aiming System</h3>
          <span class="status status-completed">Completed</span>
        </div>
        <p>A real-time auto-aiming system for RoboMaster robots running on NVIDIA Jetson Orin Nano. It detects armor plates with YOLOv8, estimates pose with PnP, predicts motion with a Kalman filter, and applies ballistic compensation to produce yaw and pitch commands. Developed with the university team for the RoboMaster University League (2024–2025).</p>
        <ul class="tech-tags">
          <li>Computer Vision</li>
          <li>YOLOv8</li>
          <li>Kalman Filter</li>
          <li>TensorRT</li>
          <li>NVIDIA Jetson</li>
        </ul>
        <div class="project-links">
          <a href="https://github.com/AMwhisper/Autoaim_2026" target="_blank" rel="noopener">GitHub</a>
          <a href="https://github.com/AMwhisper/autoaim_2025" target="_blank" rel="noopener">GitHub (2025 version)</a>
        </div>
      </div>
    </article>
    <article id="biped-robot" class="project-card">
      <figure class="project-media"><!-- <a href="/images/projects/biped-robot.jpg" data-fancybox="projects"><img loading="lazy" src="/images/projects/biped-robot.jpg" alt="Wheel-legged biped robot"></a> --></figure>
      <div class="project-body">
        <div class="project-header">
          <h3>Wheel-Legged Biped Robot: Modeling and Control</h3>
          <span class="status status-completed">Completed</span>
        </div>
        <p>Modeling, control design, and simulation of a biped serial-leg robot with wheel actuation, covering forward kinematics, virtual model control, an inverted-pendulum model with LQR balance control, and Simscape Multibody verification. The controller was implemented on an STM32-based RoboMaster development board.</p>
        <ul class="tech-tags">
          <li>LQR</li>
          <li>Virtual Model Control</li>
          <li>MATLAB / Simscape</li>
          <li>STM32</li>
          <li>C</li>
        </ul>
        <div class="project-links">
          <a href="https://github.com/AMwhisper/Biped_Serial_leg_Robot" target="_blank" rel="noopener">GitHub</a>
          <a href="/files/Biped_Serial_Leg_Robot.pdf" target="_blank" rel="noopener">Report (PDF)</a>
        </div>
      </div>
    </article>
    <article id="comm-node" class="project-card">
      <figure class="project-media"><!-- <a href="/images/projects/comm-node.png" data-fancybox="projects"><img loading="lazy" src="/images/projects/comm-node.png" alt="ROS2 to STM32 communication diagram"></a> --></figure>
      <div class="project-body">
        <div class="project-header">
          <h3>STM32–ROS2 Serial Communication Node</h3>
          <span class="status status-completed">Completed</span>
        </div>
        <p>A ROS2 node that links the auto-aiming system to the robot's embedded controller. It subscribes to targeting data, packs it with a custom protocol, and sends it to an STM32 over USART.</p>
        <ul class="tech-tags">
          <li>ROS2</li>
          <li>Serial Communication</li>
          <li>STM32</li>
          <li>Python</li>
        </ul>
        <div class="project-links">
          <a href="https://github.com/AMwhisper/comm_node" target="_blank" rel="noopener">GitHub</a>
        </div>
      </div>
    </article>
  </div>
</section>

<p class="projects-more">More repositories are available on <a href="https://github.com/AMwhisper?tab=repositories" target="_blank" rel="noopener">GitHub</a>.</p>

<link rel="stylesheet" href="/css/pages/projects.css">
