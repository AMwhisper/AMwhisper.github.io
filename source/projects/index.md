---
title: Projects
date: 2026-06-06 00:00:00
---

<p class="projects-intro">Projects are grouped by stage: current research, preparation for robot learning research, and earlier engineering work from robotics competitions and coursework.</p>

<section class="project-group">
  <h2>Current Research</h2>
  <article id="cerebel" class="project-card project-card-featured">
    <figure class="project-media"><!-- <a href="/images/projects/cerebel.png"><img src="/images/projects/cerebel.png" alt="Cerebel system architecture"></a> --></figure>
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
      <figure class="project-media"><!-- <a href="/images/projects/pusht-rollout.gif"><img src="/images/projects/pusht-rollout.gif" alt="Push-T rollout of the reproduced Diffusion Policy"></a> --></figure>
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
      <figure class="project-media"><!-- <a href="/images/projects/fetch-push.gif"><img src="/images/projects/fetch-push.gif" alt="Fetch arm performing the Push task"></a> --></figure>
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
      <figure class="project-media"><!-- <a href="/images/projects/autoaim.jpg"><img src="/images/projects/autoaim.jpg" alt="RoboMaster auto-aiming system"></a> --></figure>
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
      <figure class="project-media"><!-- <a href="/images/projects/biped-robot.jpg"><img src="/images/projects/biped-robot.jpg" alt="Wheel-legged biped robot"></a> --></figure>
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
      <figure class="project-media"><!-- <a href="/images/projects/comm-node.png"><img src="/images/projects/comm-node.png" alt="ROS2 to STM32 communication diagram"></a> --></figure>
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

<style>
body {
  background: #f4f6f8;
  color: #1f2933;
  font-family: Arial, Helvetica, sans-serif;
}

#banner {
  background: linear-gradient(135deg, #1f2933 0%, #344054 100%) !important;
}

#logo,
#subtitle {
  letter-spacing: 0;
  text-shadow: none;
}

.article-inner {
  border-radius: 4px;
  box-shadow: 0 8px 24px rgba(31, 41, 51, 0.08);
}

.projects-intro {
  color: #334e68;
}

.project-group {
  margin-top: 2.25rem;
}

.project-group h2 {
  border-bottom: 1px solid #d9e2ec;
  color: #102a43;
  padding-bottom: 0.4rem;
}

.projects-grid {
  display: grid;
  gap: 1.1rem;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  margin-top: 1rem;
}

.project-card {
  background: #fff;
  border: 1px solid #d9e2ec;
  border-radius: 4px;
  box-shadow: 0 8px 20px rgba(31, 41, 51, 0.06);
  display: flex;
  flex-direction: column;
  margin-top: 1rem;
  overflow: hidden;
}

.projects-grid .project-card {
  margin-top: 0;
}

/* Media slot: hidden until an <img> is placed inside it. */
.project-media {
  background: #f0f4f8;
  border-bottom: 1px solid #d9e2ec;
  margin: 0;
}

.project-media:empty {
  display: none;
}

.project-media img {
  display: block;
  height: auto;
  width: 100%;
}

.project-body {
  padding: 1.1rem;
}

.project-header {
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 0.75rem;
  justify-content: space-between;
}

.article-entry .project-header h3 {
  color: #102a43;
  margin: 0;
}

.status {
  border: 1px solid;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.03em;
  padding: 0.15rem 0.6rem;
  text-transform: uppercase;
  white-space: nowrap;
}

.status-ongoing {
  background: #e3f9e5;
  border-color: #91d9a0;
  color: #1f6d33;
}

.status-reproduction {
  background: #e6f0ff;
  border-color: #9bbcf0;
  color: #1d4e9e;
}

.status-self-study {
  background: #fff7e0;
  border-color: #e9c46a;
  color: #7a5200;
}

.status-completed {
  background: #f0f4f8;
  border-color: #bcccdc;
  color: #486581;
}

.article-entry .project-body p {
  margin: 0.75rem 0;
}

.article-entry ul.architecture {
  margin: 0.75rem 0;
  padding-left: 1.2rem;
}

.article-entry ul.architecture li {
  margin: 0.35rem 0;
}

.article-entry ul.project-metrics {
  margin: 0.5rem 0;
  padding-left: 1.2rem;
}

.article-entry ul.project-metrics:empty {
  display: none;
}

.article-entry ul.tech-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  list-style: none;
  margin: 0.75rem 0;
  padding: 0;
}

.article-entry ul.tech-tags li {
  background: #f0f4f8;
  border-radius: 3px;
  color: #334e68;
  font-size: 0.8rem;
  list-style: none;
  margin: 0;
  padding: 0.2rem 0.5rem;
}

.project-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.9rem;
}

.project-links a {
  border: 1px solid #bcccdc;
  border-radius: 4px;
  color: #102a43;
  font-size: 0.9rem;
  font-weight: 700;
  padding: 0.4rem 0.7rem;
  text-decoration: none;
}

.project-links a:first-child {
  background: #102a43;
  border-color: #102a43;
  color: #fff;
}

.projects-more {
  color: #52606d;
  margin-top: 2rem;
}

@media (min-width: 760px) {
  .project-card-featured {
    flex-direction: row;
  }

  .project-card-featured .project-media {
    border-bottom: 0;
    border-right: 1px solid #d9e2ec;
    flex: 0 0 38%;
  }
}
</style>
