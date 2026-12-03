window.AHP = {
  name: 'AI and Human Purpose Initiative',
  shortName: 'AI and Human Purpose',
  question: 'What should AI be in service of, and who decides?',
  intro: 'The AI and Human Purpose Initiative is a cross-disciplinary research group. We study how people keep the ability to find their own paths as AI takes on more of what they do.',
  facts: [
    ['Started fall 2026', 'at Stanford University'],
    ['Faculty advisor', 'Alex “Sandy” Pentland'],
    ['Weekly meeting', 'In person and on Zoom']
  ],
  work: [
    { year: 'In review', type: 'review', label: 'In review', title: 'A shared research agenda for AI and human purpose', by: 'Twenty authors from the initiative', venue: 'Preprint forthcoming' },
    { year: '2026', type: 'paper', label: 'Paper', title: 'Position: Machine Learning Research Should Be Guided by Explicit, Pluralistic Models of Human Purpose', by: 'Utsav Gupta', venue: 'ICML 2026', url: 'https://proceedings.mlr.press/v306/gupta26g.html' },
    { year: '2026', type: 'poster', label: 'Poster', title: 'What Should Humans Refuse to Delegate to AI? A Turing Test for Civilization', by: 'Utsav Gupta', venue: 'HCOMP 2026', url: 'https://hcomp.acm.org/2026/pdf/CI_2026_and_HCOMP_2026_camera_ready_XXX163.pdf' },
    { year: '2026', type: 'talk', label: 'Talk', title: 'The Turing Test for Civilization: Human Purpose and the Work We Should Not Automate', by: 'Utsav Gupta', venue: 'AGLSP 2026 · Third-place student presentation award' }
  ],
  fields: { eng: 'Engineering', hum: 'Humanities', law: 'Law', pol: 'Policy and ethics', eco: 'Digital economy', med: 'Medicine and science', edu: 'Education', oth: 'Field to add' },
  fieldOrder: ['eng', 'hum', 'law', 'pol', 'eco', 'med', 'edu', 'oth'],
  team: [
    { name: 'Alex “Sandy” Pentland', detail: 'Faculty advisor', role: 'advisor', field: 'eco',
      photo: 'assets/team/pentland-hai.png',
      position: 'Center Fellow, Stanford Institute for Human-Centered AI',
      bio: 'Sandy is faculty lead for digital society at Stanford HAI and the Stanford Digital Economy Lab. He is Toshiba Professor at MIT and a member of the US National Academies. His current focus is on problems and opportunities in using AI to improve our social institutions.',
      link: 'https://profiles.stanford.edu/alex-pentland' },
    { name: 'Utsav Gupta', detail: 'Master of Liberal Arts', role: 'lead', title: 'Director', field: 'hum', photo: 'assets/team/utsav-gupta.jpg', bio: 'Utsav founded the AI and Human Purpose Initiative and serves as its director. He is a Master of Liberal Arts student at Stanford and co-directs the Stanford HAI Cognitive Security Task Force. His ICML 2026 position paper argues that machine learning research should be guided by explicit models of human purpose. He holds a JD from Georgetown Law and a BS in bioengineering and a BA in political science from UC San Diego, and was named to the Silicon Valley Business Journal’s 40 Under 40 list in 2025.', links: [{ label: 'Website', url: 'https://utsavgupta.com' }, { label: 'LinkedIn', url: 'https://www.linkedin.com/in/utsavgupta/' }] },
    { name: 'César J. Arévalo', detail: 'Law, JD', role: 'member', field: 'law' },
    { name: 'Tammer Bagdasarian', detail: 'Law, JD', role: 'member', field: 'law', photo: 'assets/team/tammer-bagdasarian.jpg', link: 'https://cyber.fsi.stanford.edu/people/tammer-bagdasarian', bio: 'Tammer is a JD candidate at Stanford Law School. As a Stanford undergraduate, he majored in communication, was an executive editor at The Stanford Daily, and worked as a research assistant in the Social Media Lab on the spread of misinformation online and the psychological impacts of AI.' },
    { name: 'Halkano Boru', detail: 'International Policy, MA', role: 'member', field: 'pol', photo: 'assets/team/halkano-boru.jpg', link: 'https://fsi.stanford.edu/masters-degree/people/halkano-boru', bio: 'Halkano is a student in the Ford Dorsey Master’s in International Policy program at Stanford, a Hoover History Lab Fellow at the Hoover Institution, and chief editor of the Stanford International Policy Review. His research covers emerging technologies, particularly AI, and the geopolitics of technology.' },
    { name: 'Nathan Canadas', detail: 'Law, JD', role: 'lead', field: 'law' },
    { name: 'Jennifer Chien', detail: 'Embedded Ethics, postdoctoral fellow', role: 'member', field: 'pol', photo: 'assets/team/jennifer-chien.jpg', link: 'https://hai.stanford.edu/people/jennifer-chien', bio: 'Jennifer is an Embedded Ethics Fellow with Stanford HAI and the Computer Science department, and holds a PhD in computer science from UC San Diego. Their research combines philosophical analysis with technical knowledge of AI pipelines and centers on user agency.' },
    { name: 'Waleed Haider', detail: 'Political Science, undergraduate', role: 'member', field: 'pol', link: 'https://stanforddaily.com/author/waleedhaider/', bio: 'Waleed is an undergraduate at Stanford and writes opinion columns for The Stanford Daily.' },
    { name: 'Tessa Haining', detail: 'Modern Thought and Literature, PhD', role: 'lead', field: 'hum', photo: 'assets/team/tessa-haining.jpg', link: 'https://mtl.stanford.edu/people/tessa-karin-joffe-haining', bio: 'Tessa is a PhD student in Stanford’s Modern Thought and Literature program, based in the Departments of English and Political Science. She uses traditional and computational methods to study literature’s public role and is interested in what humanistic knowledge can bring to artificial intelligence. Tessa holds an MPhil in Modern Languages from Oxford, where she was a Rhodes Scholar, and an AB from Harvard in chemistry and comparative literature.' },
    { name: 'Shubh Anuj Jain', detail: 'Electrical Engineering and Computer Science, undergraduate', role: 'member', field: 'eng' },
    { name: 'Max Kanwal', detail: 'Electrical Engineering, PhD', role: 'lead', field: 'eng', photo: 'assets/team/max-kanwal.png', link: 'https://neuroscience.stanford.edu/people/max-kanwal', bio: 'Max studied electrical engineering and computer science and mathematics at UC Berkeley. His research interest is a common theoretical framework for understanding natural and artificial intelligence.' },
    { name: 'Max Lamparth', detail: 'Research fellow, Hoover Institution', role: 'member', field: 'pol', photo: 'assets/team/max-lamparth.jpg', link: 'https://www.hoover.org/profiles/max-lamparth', bio: 'Max is a research fellow at the Hoover Institution’s Technology Policy Accelerator, where he focuses on artificial intelligence. He specializes in the interpretability and robustness of AI systems, ethical decision-making of language models, and uncertainty quantification.' },
    { name: 'Christina Langer', detail: 'Digital fellow, Digital Economy Lab', role: 'member', field: 'eco', photo: 'assets/team/christina-langer.jpg', link: 'https://digitaleconomy.stanford.edu/person/christina-langer/', bio: 'Christina is a postdoctoral researcher at the Stanford Digital Economy Lab, where she studies how technology reshapes work, skills, and the decisions firms make. She holds a PhD in economics from KU Eichstätt-Ingolstadt.' },
    { name: 'AJ Jie-Hao Lim', detail: 'Philosophy, undergraduate', role: 'lead', field: 'hum' },
    { name: 'Robert Kesi Liu', detail: 'History, undergraduate', role: 'lead', field: 'hum', photo: 'assets/team/robert-liu.jpg', link: 'https://profiles.stanford.edu/robert-liu', bio: 'Robert studies history at Stanford and is interested in how the American West shaped the country’s scientific and technological enterprise. Robert has been a Bill Lane Center intern at the California Council on Science and Technology.' },
    { name: 'Jocasta Manasseh-Lewis', detail: 'Bioengineering, PhD', role: 'lead', field: 'eng', link: 'https://profiles.stanford.edu/jocasta-manasseh-lewis', bio: 'Jocasta is a PhD student in bioengineering at Stanford. As an undergraduate, Jocasta did research in the DiCarlo Lab at MIT on the ventral visual stream.' },
    { name: 'Lizet Martinez', detail: 'Education, MA', role: 'lead', field: 'edu' },
    { name: 'Rebecca Neff', detail: 'Computer Science, MS, University of Pennsylvania', role: 'lead', field: 'eng' },
    { name: 'Chloe Mai Nguyen', detail: 'Law, JD', role: 'member', field: 'law', photo: 'assets/team/chloe-nguyen.jpg', link: 'https://knight-hennessy.stanford.edu/people/chloe-nguyen', bio: 'Chloe is pursuing a JD at Stanford Law School as a Knight-Hennessy Scholar. She holds a bachelor’s degree in public policy from Duke University and a master’s degree in digital policy from University College Dublin.' },
    { name: 'Beth Porter', detail: 'Digital Economy Lab', role: 'member', field: 'eco', photo: 'assets/team/beth-porter.jpg', link: 'https://digitaleconomy.stanford.edu/person/beth-porter/', bio: 'Beth is on the research team at the Stanford Digital Economy Lab and works on the Loyal Agents project.' },
    { name: 'Joanne Rodrigues', detail: 'Data scientist and author', role: 'lead', field: 'oth', photo: 'assets/team/joanne-rodrigues.jpg', bio: 'Joanne is a data scientist and the author of Product Analytics: Applied Data Science Techniques for Actionable Consumer Insights, published in Pearson’s Data and Analytics Series. She holds master’s degrees in mathematics from the London School of Economics and in demography and political science from UC Berkeley, and a bachelor’s degree in international political economy from Georgetown University.', links: [{ label: 'LinkedIn', url: 'https://www.linkedin.com/in/joanne-c-rodrigues/' }] },
    { name: 'Saumya Shyam Sao', detail: 'Medicine and Epidemiology, MD/MS', role: 'member', field: 'med', photo: 'assets/team/saumya-sao.jpg', link: 'https://profiles.stanford.edu/saumya-sao', bio: 'Saumya is an MD student at Stanford with a scholarly concentration in clinical research, and a master’s student in epidemiology and clinical research. Saumya cofounded the Violet Project, a digital health nonprofit that supplies free period products to young people in Maryland, and was named to the Forbes 30 Under 30 Healthcare list in 2023.' },
    { name: 'Chloe Socha', detail: 'Visiting scholar, Communication', role: 'lead', field: 'oth', photo: 'assets/team/chloe-socha.jpg', link: 'https://profiles.stanford.edu/chloe-socha', bio: 'Chloe is a sociologist whose research examines how organizations respond to social transformations, with a PhD from Sciences Po Paris. Her current research looks at how AI ethics work is being professionalized inside technology companies, think tanks, and NGOs.' },
    { name: 'Dipashreya Sur', detail: 'Civil Engineering, PhD', role: 'lead', field: 'eng', photo: 'assets/team/dipashreya-sur.jpg', link: 'https://www.uil.stanford.edu/team', bio: 'Dipashreya is a PhD candidate and graduate research assistant at the Stanford Urban Informatics Lab. Her research explores optimizing building energy efficiency using generative AI.' },
    { name: 'Shamim Tong', detail: 'Attorney', role: 'member', field: 'law' },
    { name: 'Caryn Tran', detail: 'Northwestern University', role: 'member', field: 'oth', photo: 'assets/team/caryn-tran.webp', link: 'https://sesp.northwestern.edu/graduate-professional/computer-science-and-learning-sciences/phd-students/', bio: 'Caryn is a PhD student at Northwestern University’s School of Education and Social Policy. Caryn’s research interests are K-8 computer science education, collaborative learning, and visual programming languages.' },
    { name: 'Vonn Maki Vanier', detail: 'Mathematics and Music, undergraduate', role: 'lead', field: 'med', photo: 'assets/team/vonn-vanier.jpg', link: 'https://profiles.stanford.edu/vonn-vanier', bio: 'Vonn is a composer and pianist studying at Stanford. His debut album, Dawn, was released by Montclair Records and features seven original compositions for orchestra, chamber ensemble, and solo piano.' },
    { name: 'Marie C. Williams', detail: 'Law, JD', role: 'member', field: 'law' },
    { name: 'Vince Wu', detail: '', role: 'member', field: 'oth' }
  ],
  streams: [
    ['Research and publications', 'Shared papers, starting with one written by twenty members.'],
    ['Policy and governance', 'How people can challenge and revise the goals AI systems are given.'],
    ['Weekly readings and cases', 'A paper or a case each week, discussed across disciplines.'],
    ['Speaker series', 'Guests from research, industry, and policy, hosted by members.'],
    ['AI and mathematical research', 'What changes for mathematicians when AI can find a path to a proof.']
  ],
  join: {
    title: 'Join us',
    lead: 'Join our group. We welcome students, postdocs, and researchers from any field and any institution.',
    text: 'We meet every week, in person and on Zoom, and share notes with everyone who can’t attend. Tell us what you work on, and we’ll send you the meeting details. For talks, collaborations, or press, use the same form.',
    cta: 'Ask to join',
    form: {
      googleFormId: '1FAIpQLSe-yRThYddds1PmxR4gvqTqu7pE3GOLOZtqzwMHvd5V6oOqbg',
      entries: { about: 'entry.942024524', name: 'entry.978088262', email: 'entry.1950190439', affiliation: 'entry.374338998', message: 'entry.1965061413' },
      about: [
        { label: 'Joining the group', ask: 'What are you working on, and what draws you to the group?', cta: 'Ask to join' },
        { label: 'A talk or collaboration', ask: 'Your message', cta: 'Send message' },
        { label: 'Press', ask: 'Your message', cta: 'Send message' },
        { label: 'Something else', ask: 'Your message', cta: 'Send message' }
      ],
      thanks: 'Thank you. We read every message and will write back.'
    }
  }
};
