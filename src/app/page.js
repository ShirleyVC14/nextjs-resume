// src/app/page.js
export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-10 font-sans bg-zinc-50 dark:bg-black text-gray-800 dark:text-zinc-50">

      {/* HEADER */}
      <header className="mb-8 border-b border-gray-300 pb-4">
        <h1 className="text-3xl font-bold mb-1">Shirley Vanoni-Calderon</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Tampa, Florida | shirleyvanoni14@gmail.com | (813) 735-3731
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          <a href="https://www.linkedin.com/in/shirley-vanoni-b39ba228b" className="text-blue-600 hover:underline">
            LinkedIn
          </a> | 
          <a href="https://github.com/ShirleyVC14" className="ml-1 text-blue-600 hover:underline">
            GitHub
          </a>
        </p>
      </header>

      {/* SUMMARY */}
      <section className="mb-6">
        <h2 className="text-lg font-bold uppercase tracking-wide mb-2">Summary</h2>
        <p className="text-gray-700 dark:text-gray-300">
          Business Analytics & Information Systems student with experience in customer service, data analytics projects, and technical skills in JavaScript, HTML, CSS, and data visualization tools.
        </p>
      </section>

      {/* EDUCATION */}
      <section className="mb-6 border-t border-gray-200 pt-6">
        <h2 className="text-lg font-bold uppercase tracking-wide mb-2">Education</h2>
        <p className="text-gray-700 dark:text-gray-300">
          University of South Florida | Tampa, FL <br />
          Major: Business Analytics and Information Systems <br />
          Minor: Risk Management and Insurance <br />
          May 2027 | GPA: 3.6
        </p>
      </section>

      {/* WORK EXPERIENCE */}
      <section className="mb-6 border-t border-gray-200 pt-6">
        <h2 className="text-lg font-bold uppercase tracking-wide mb-2">Work Experience</h2>
        <p className="text-gray-700 dark:text-gray-300 font-semibold">Carrabba’s Italian Grill – Host/To-go/Catering/Server | Tampa, FL</p>
        <p className="text-gray-700 dark:text-gray-300 italic">September 2022 – Present</p>
        <ul className="list-disc list-inside mt-2 text-gray-700 dark:text-gray-300">
          <li>Managed customer interactions, generating over $5,000 in weekly sales revenue.</li>
          <li>Assisted with order processing, recommendations, and special requests, consistently exceeding customer expectations while handling over 100 customers.</li>
          <li>Demonstrated effective multitasking and communication skills in a high-pressure, fast-paced environment.</li>
          <li>Trained over 10 team members and supported cross-training to enhance team flexibility and knowledge sharing.</li>
        </ul>
      </section>

      {/* PROJECTS & EXPERIENCE */}
      <section className="mb-6 border-t border-gray-200 pt-6">
        <h2 className="text-lg font-bold uppercase tracking-wide mb-2">Relevant Projects & Experience</h2>

        <p className="text-gray-700 dark:text-gray-300 font-semibold">Product Dashboard – Personal Project | Spring 2026</p>
        <p className="text-gray-700 dark:text-gray-300 italic">JavaScript, HTML, CSS</p>
        <ul className="list-disc list-inside mt-2 text-gray-700 dark:text-gray-300">
          <li>Developed a dynamic product dashboard using vanilla JavaScript, HTML, and CSS.</li>
          <li>Integrated external API data and displayed products with interactive UI components.</li>
          <li>Implemented asynchronous data fetching using async/await and Promises (.then).</li>
          <li>Designed responsive layout and hover effects to enhance user experience.</li>
          <li>Managed project using Git and GitHub. <a href="https://github.com/ShirleyVC14/product-dashboard-vanilla-js" className="text-blue-600 hover:underline">Repo Link</a></li>
        </ul>

        <p className="mt-4 text-gray-700 dark:text-gray-300 font-semibold">Data Analytics Dashboard Project – University of South Florida | Fall 2025</p>
        <ul className="list-disc list-inside mt-2 text-gray-700 dark:text-gray-300">
          <li>Built interactive dashboards using Excel and Tableau to analyze business data.</li>
          <li>Created KPI metrics including total sales, profit, and profit margins with filters.</li>
          <li>Identified trends and inconsistencies, presenting actionable insights.</li>
          <li>Delivered findings through professional presentations.</li>
        </ul>
      </section>

      {/* STUDENT INVOLVEMENT */}
      <section className="mb-6 border-t border-gray-200 pt-6">
        <h2 className="text-lg font-bold uppercase tracking-wide mb-2">Student Involvement</h2>
        <ul className="list-disc list-inside text-gray-700 dark:text-gray-300">
          <li>USF Muma College of Business – Corporate Mentor Program: Participated in career-readiness workshops, mentorship, and networking events supporting first-generation juniors and seniors.</li>
          <li>USF Gamma Iota Sigma Delta Beta Chapter – Member: Engaged in professional development and industry-related activities focused on risk management and insurance.</li>
          <li>USF Study Abroad Program – Business in Florence (Summer 2025): Completed faculty-led business courses while gaining exposure to international business practices and cultural insights.</li>
        </ul>
      </section>

      {/* TECHNICAL SKILLS */}
      <section className="mb-6 border-t border-gray-200 pt-6">
        <h2 className="text-lg font-bold uppercase tracking-wide mb-2">Technical Skills</h2>
        <ul className="list-disc list-inside text-gray-700 dark:text-gray-300">
          <li>Programming & Web: JavaScript (Basic), HTML, CSS</li>
          <li>Software: Microsoft Excel, Tableau, PowerPoint, Word, Visual Studio Code, Git, GitHub</li>
          <li>Data Skills: Data Collection, Analysis, Dashboard Creation, Reporting, SWOT Analysis</li>
          <li>Languages: English (Fluent), Spanish (Proficient)</li>
        </ul>
      </section>

    </main>
  );
}
