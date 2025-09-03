"use client";

import Image from "next/image";
import Link from "next/link";
import Squares from "@/components/Squares";
import Footer from "@/components/Footer";

export default function TeamPage() {

  const teamData = {
    leadership: [
      {
        name: "Dr. Masilamani V",
        role: "Faculty Advisor",
        image: "/assets/team/masilamani.jpg",
        wing: "Faculty Advisor"
      },
      {
        name: "Avinaash A",
        role: "Head Core",
        image: "/assets/team/avinaash.jpg",
        wing: "Leadership"
      },
      {
        name: "Nivedh Biju P",
        role: "Technical Head",
        image: "/assets/team/nivedh.jpg",
        wing: "Leadership"
      },
      {
        name: "Sharad Kumar Dubey",
        role: "Manager",
        image: "/assets/team/sharad.jpg",
        wing: "Management"
      }
    ],
    prit: [
      {
        name: "C.V Krishna Surya",
        role: "PRIT Core",
        image: "/assets/team/krishna.jpeg",
        wing: "PRIT"
      },
      {
        name: "Shishir A",
        role: "PRIT Core",
        image: "/assets/team/shishir.jpg",
        wing: "PRIT"
      },
      {
        name: "P Sai Shreyansh",
        role: "PRIT Joint Core",
        image: "/assets/team/shreyansh.png",
        wing: "PRIT"
      },
      {
        name: "Thatipalli Santhoshini",
        role: "PRIT Joint Core",
        image: "/assets/team/santhoshini.jpg",
        wing: "PRIT"
      },
      {
        name: "Anjana Chandru",
        role: "PRIT Joint Core",
        image: "/assets/team/anjana.jpg",
        wing: "PRIT"
      },
      {
        name: "Bharath B",
        role: "PRIT Joint Core",
        image: "/assets/team/bharath.jpg",
        wing: "PRIT"
      }
    ],
    ai: [
      {
        name: "Shashank Godavari",
        role: "AI Core",
        image: "/assets/team/shashank.jpeg",
        wing: "AI"
      },
      {
        name: "Jatin",
        role: "AI Core",
        image: "/assets/team/jatin.jpg",
        wing: "AI"
      },
      {
        name: "Srinath S",
        role: "AI Joint Core",
        image: "/assets/team/srinath.jpg",
        wing: "AI"
      },
      {
        name: "LAXMI NIVAS MAROJU",
        role: "AI Joint Core",
        image: "/assets/team/laxmi.jpg",
        wing: "AI"
      },
      {
        name: "Dharmendra R",
        role: "AI Joint Core",
        image: "/assets/team/dharmendra.png",
        wing: "AI"
      },
      {
        name: "Sagar K Pillai",
        role: "AI Joint Core",
        image: "/assets/team/sagar.jpg",
        wing: "AI"
      }
    ],
    cp: [
      {
        name: "Dhanya V",
        role: "CP Core",
        image: "/assets/team/dhanya.jpg",
        wing: "CP"
      },
      {
        name: "Indra Kumar",
        role: "CP Core",
        image: "/assets/team/indra.jpeg",
        wing: "CP"
      },
      {
        name: "Aayushya Paswan",
        role: "CP Joint Core",
        image: "/assets/team/aayushya.jpg",
        wing: "CP"
      },
      {
        name: "Aditya Misra",
        role: "CP Joint Core",
        image: "/assets/team/aditya.jpg",
        wing: "CP"
      },
      {
        name: "Shuvam Kayal",
        role: "CP Joint Core",
        image: "/assets/team/shuvam.jpg",
        wing: "CP"
      },
      {
        name: "S Madhavan",
        role: "CP Joint Core",
        image: "/assets/team/madhavan.jpg",
        wing: "CP"
      }
    ],
    edith: [
      {
        name: "Aayush Mishra",
        role: "EdITH Core",
        image: "/assets/team/aayush.jpg",
        wing: "EdITH"
      },
      {
        name: "Subhasree Yenigalla",
        role: "EdITH Core",
        image: "/assets/team/subhashree.jpg",
        wing: "EdITH"
      },
      {
        name: "Guna Lankalapalli",
        role: "EdITH Joint Core",
        image: "/assets/team/guna.jpg",
        wing: "EdITH"
      },
      {
        name: "D G Threksha",
        role: "EdITH Joint Core",
        image: "/assets/team/threksha.jpg",
        wing: "EdITH"
      },
      {
        name: "Pujit Sahu",
        role: "EdITH Joint Core",
        image: "/assets/team/pujit.jpg",
        wing: "EdITH"
      },
      {
        name: "Arpit Pandey",
        role: "EdITH Joint Core",
        image: "/assets/team/arpit.jpg",
        wing: "EdITH"
      }
    ],
    networking: [
      {
        name: "Parth Pandey",
        role: "Networking Core",
        image: "/assets/team/parth.png",
        wing: "Networking"
      },
      {
        name: "Tarun Mamillapalli",
        role: "Networking Core",
        image: "/assets/team/tarun.jpg",
        wing: "Networking"
      },
      {
        name: "Piyush Mishra",
        role: "Networking Joint Core",
        image: "/assets/team/piyush.jpg",
        wing: "Networking"
      },
      {
        name: "Haridharan Shankar",
        role: "Networking Joint Core",
        image: "/assets/team/haridharan.webp",
        wing: "Networking"
      },
      {
        name: "Vihaan Gupta",
        role: "Networking Joint Core",
        image: "/assets/team/vihaan.jpg",
        wing: "Networking"
      },
      {
        name: "Sai akshay",
        role: "Networking Joint Core",
        image: "/assets/team/akshay.jpg",
        wing: "Networking"
      }
    ]
  };

  const getWingColor = (wing: string) => {
    switch (wing) {
      case "AI": return "border-[var(--cs-cyan)] bg-[var(--cs-cyan)]/10";
      case "CP": return "border-[var(--cs-yellow)] bg-[var(--cs-yellow)]/10";
      case "PRIT": return "border-[var(--cs-blue)] bg-[var(--cs-blue)]/10";
      case "EdITH": return "border-[var(--cs-green)] bg-[var(--cs-green)]/10";
      case "Networking": return "border-purple-500 bg-purple-500/10";
      case "Leadership": return "border-orange-500 bg-orange-500/10";
      case "Management": return "border-red-500 bg-red-500/10";
      case "Mentor": return "border-gray-600 bg-gray-600/10";
      default: return "border-gray-400 bg-gray-400/10";
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">

      {/* Main Content */}
      <main className="pt-32 pb-16 min-h-screen relative">
        {/* Animated grid background */}
        <div className="absolute inset-0 z-0">
          <Squares
            speed={0.5}
            squareSize={40}
            direction="diagonal"
            borderColor="#ffffff22"
            hoverFillColor="#ffffff18"
          />
        </div>

        <div className="mx-auto w-[min(1100px,95%)] relative z-10">
          {/* Gradient Title */}
          <div className="text-center mb-12">
            <h1 className="animated-gradient-text text-5xl md:text-6xl lg:text-7xl font-extrabold mb-4">
              Our Team
            </h1>
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
              Meet the passionate individuals driving innovation and excellence at CS Club
            </p>
          </div>

          {/* Mentor Section */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-[var(--cs-cyan)] mb-8 text-center">Faculty Advisor</h2>
            <div className="flex justify-center">
              <div
                className="rounded-2xl p-8 border backdrop-blur-xl bg-white/70 dark:bg-black/40 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] overflow-hidden w-72 h-96"
                style={{ borderColor: "#6b7280" }}
              >
                <div className="text-center h-full flex flex-col justify-center">
                  <div className="w-32 h-40 mx-auto mb-6 rounded-2xl overflow-hidden border-4 border-white dark:border-gray-800 shadow-lg">
                    <Image 
                      src={teamData.leadership[0].image} 
                      alt={teamData.leadership[0].name} 
                      width={128} 
                      height={160} 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <h3 className="text-2xl font-bold text-[var(--cs-blue)] mb-3">{teamData.leadership[0].name}</h3>
                  <p className="text-foreground/70 font-medium text-lg">{teamData.leadership[0].role}</p>
                </div>
              </div>
            </div>
          </section>

          {/* Leadership Section */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-[var(--cs-cyan)] mb-8 text-center">Leadership</h2>
            <div className="flex justify-center gap-8 mb-8">
              {teamData.leadership.slice(1, 3).map((member, index) => (
                <div
                  key={member.name}
                  className="rounded-2xl p-6 border backdrop-blur-xl bg-white/70 dark:bg-black/40 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] overflow-hidden w-64 h-80"
                  style={{ borderColor: "#f97316" }}
                >
                  <div className="text-center h-full flex flex-col justify-center">
                    <div className="w-24 h-32 mx-auto mb-4 rounded-2xl overflow-hidden border-3 border-white dark:border-gray-800 shadow-lg">
                      <Image 
                        src={member.image} 
                        alt={member.name} 
                        width={96} 
                        height={128} 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                    <h3 className="text-xl font-bold text-[var(--cs-blue)] mb-2">{member.name}</h3>
                    <p className="text-foreground/70 font-medium">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-center">
              <div
                className="rounded-2xl p-6 border backdrop-blur-xl bg-white/70 dark:bg-black/40 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] overflow-hidden w-64 h-80"
                style={{ borderColor: "#ef4444" }}
              >
                <div className="text-center h-full flex flex-col justify-center">
                  <div className="w-24 h-32 mx-auto mb-4 rounded-2xl overflow-hidden border-3 border-white dark:border-gray-800 shadow-lg">
                    <Image 
                      src={teamData.leadership[3].image} 
                      alt={teamData.leadership[3].name} 
                      width={96} 
                      height={128} 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <h3 className="text-xl font-bold text-[var(--cs-blue)] mb-2">{teamData.leadership[3].name}</h3>
                  <p className="text-foreground/70 font-medium">{teamData.leadership[3].role}</p>
                </div>
              </div>
            </div>
          </section>

          {/* AI Section */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-[var(--cs-cyan)] mb-8 text-center">AI Wing</h2>
            <div className="flex justify-center gap-8 mb-8">
              {teamData.ai.slice(0, 2).map((member, index) => (
                <div
                  key={member.name}
                  className="rounded-2xl p-6 border backdrop-blur-xl bg-white/70 dark:bg-black/40 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] overflow-hidden w-56 h-72"
                  style={{ borderColor: "#00AEEF" }}
                >
                  <div className="text-center h-full flex flex-col justify-center">
                    <div className="w-20 h-28 mx-auto mb-4 rounded-2xl overflow-hidden border-3 border-white dark:border-gray-800 shadow-lg">
                      <Image 
                        src={member.image} 
                        alt={member.name} 
                        width={80} 
                        height={112} 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                    <h3 className="text-lg font-bold text-[var(--cs-blue)] mb-2">{member.name}</h3>
                    <p className="text-sm text-foreground/70">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-center gap-6">
              {teamData.ai.slice(2).map((member, index) => (
                <div
                  key={member.name}
                  className="rounded-2xl p-5 border backdrop-blur-xl bg-white/70 dark:bg-black/40 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] overflow-hidden w-56 h-72"
                  style={{ borderColor: "#00AEEF" }}
                >
                  <div className="text-center h-full flex flex-col justify-center">
                    <div className="w-20 h-28 mx-auto mb-3 rounded-2xl overflow-hidden border-2 border-white dark:border-gray-800 shadow-md">
                      <Image 
                        src={member.image} 
                        alt={member.name} 
                        width={64} 
                        height={96} 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                    <h3 className="text-base font-bold text-[var(--cs-blue)] mb-1">{member.name}</h3>
                    <p className="text-xs text-foreground/70">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* CP Section */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-[var(--cs-cyan)] mb-8 text-center">CP Wing</h2>
            <div className="flex justify-center gap-8 mb-8">
              {teamData.cp.slice(0, 2).map((member, index) => (
                <div
                  key={member.name}
                  className="rounded-2xl p-6 border backdrop-blur-xl bg-white/70 dark:bg-black/40 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] overflow-hidden w-56 h-72"
                  style={{ borderColor: "#FFF200" }}
                >
                  <div className="text-center h-full flex flex-col justify-center">
                    <div className="w-20 h-28 mx-auto mb-4 rounded-2xl overflow-hidden border-3 border-white dark:border-gray-800 shadow-lg">
                      <Image 
                        src={member.image} 
                        alt={member.name} 
                        width={80} 
                        height={112} 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                    <h3 className="text-lg font-bold text-[var(--cs-blue)] mb-2">{member.name}</h3>
                    <p className="text-sm text-foreground/70">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-center gap-6">
              {teamData.cp.slice(2).map((member, index) => (
                <div
                  key={member.name}
                  className="rounded-2xl p-5 border backdrop-blur-xl bg-white/70 dark:bg-black/40 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] overflow-hidden w-56 h-72"
                  style={{ borderColor: "#FFF200" }}
                >
                  <div className="text-center h-full flex flex-col justify-center">
                    <div className="w-20 h-28 mx-auto mb-3 rounded-2xl overflow-hidden border-2 border-white dark:border-gray-800 shadow-md">
                      <Image 
                        src={member.image} 
                        alt={member.name} 
                        width={64} 
                        height={96} 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                    <h3 className="text-base font-bold text-[var(--cs-blue)] mb-1">{member.name}</h3>
                    <p className="text-xs text-foreground/70">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* PRIT Section */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-[var(--cs-cyan)] mb-8 text-center">PRIT Wing</h2>
            <div className="flex justify-center gap-8 mb-8">
              {teamData.prit.slice(0, 2).map((member, index) => (
                <div
                  key={member.name}
                  className="rounded-2xl p-6 border backdrop-blur-xl bg-white/70 dark:bg-black/40 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] overflow-hidden w-56 h-72"
                  style={{ borderColor: "#0047AB" }}
                >
                  <div className="text-center h-full flex flex-col justify-center">
                    <div className="w-20 h-28 mx-auto mb-4 rounded-2xl overflow-hidden border-3 border-white dark:border-gray-800 shadow-lg">
                      <Image 
                        src={member.image} 
                        alt={member.name} 
                        width={80} 
                        height={112} 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                    <h3 className="text-lg font-bold text-[var(--cs-blue)] mb-2">{member.name}</h3>
                    <p className="text-sm text-foreground/70">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-center gap-6">
              {teamData.prit.slice(2).map((member, index) => (
                <div
                  key={member.name}
                  className="rounded-2xl p-5 border backdrop-blur-xl bg-white/70 dark:bg-black/40 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] overflow-hidden w-56 h-72"
                  style={{ borderColor: "#0047AB" }}
                >
                  <div className="text-center h-full flex flex-col justify-center">
                    <div className="w-20 h-28 mx-auto mb-3 rounded-2xl overflow-hidden border-2 border-white dark:border-gray-800 shadow-md">
                      <Image 
                        src={member.image} 
                        alt={member.name} 
                        width={64} 
                        height={96} 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                    <h3 className="text-base font-bold text-[var(--cs-blue)] mb-1">{member.name}</h3>
                    <p className="text-xs text-foreground/70">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* EdITH Section */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-[var(--cs-cyan)] mb-8 text-center">EdITH Wing</h2>
            <div className="flex justify-center gap-8 mb-8">
              {teamData.edith.slice(0, 2).map((member, index) => (
                <div
                  key={member.name}
                  className="rounded-2xl p-6 border backdrop-blur-xl bg-white/70 dark:bg-black/40 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] overflow-hidden w-56 h-72"
                  style={{ borderColor: "#16a34a" }}
                >
                  <div className="text-center h-full flex flex-col justify-center">
                    <div className="w-20 h-28 mx-auto mb-4 rounded-2xl overflow-hidden border-3 border-white dark:border-gray-800 shadow-lg">
                      <Image 
                        src={member.image} 
                        alt={member.name} 
                        width={80} 
                        height={112} 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                    <h3 className="text-lg font-bold text-[var(--cs-blue)] mb-2">{member.name}</h3>
                    <p className="text-sm text-foreground/70">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-center gap-6">
              {teamData.edith.slice(2).map((member, index) => (
                <div
                  key={member.name}
                  className="rounded-2xl p-5 border backdrop-blur-xl bg-white/70 dark:bg-black/40 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] overflow-hidden w-56 h-72"
                  style={{ borderColor: "#16a34a" }}
                >
                  <div className="text-center h-full flex flex-col justify-center">
                    <div className="w-20 h-28 mx-auto mb-3 rounded-2xl overflow-hidden border-2 border-white dark:border-gray-800 shadow-md">
                      <Image 
                        src={member.image} 
                        alt={member.name} 
                        width={64} 
                        height={96} 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                    <h3 className="text-base font-bold text-[var(--cs-blue)] mb-1">{member.name}</h3>
                    <p className="text-xs text-foreground/70">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Networking Section */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-[var(--cs-cyan)] mb-8 text-center">Networking Wing</h2>
            <div className="flex justify-center gap-8 mb-8">
              {teamData.networking.slice(0, 2).map((member, index) => (
                <div
                  key={member.name}
                  className="rounded-2xl p-6 border backdrop-blur-xl bg-white/70 dark:bg-black/40 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] overflow-hidden w-56 h-72"
                  style={{ borderColor: "#a855f7" }}
                >
                  <div className="text-center h-full flex flex-col justify-center">
                    <div className="w-20 h-28 mx-auto mb-4 rounded-2xl overflow-hidden border-3 border-white dark:border-gray-800 shadow-lg">
                      <Image 
                        src={member.image} 
                        alt={member.name} 
                        width={80} 
                        height={112} 
                        className="w-full h-full object-cover" 
                        />
                    </div>
                    <h3 className="text-lg font-bold text-[var(--cs-blue)] mb-2">{member.name}</h3>
                    <p className="text-sm text-foreground/70">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-center gap-6">
              {teamData.networking.slice(2).map((member, index) => (
                <div
                  key={member.name}
                  className="rounded-2xl p-5 border backdrop-blur-xl bg-white/70 dark:bg-black/40 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] overflow-hidden w-56 h-72"
                  style={{ borderColor: "#a855f7" }}
                >
                  <div className="text-center h-full flex flex-col justify-center">
                    <div className="w-20 h-28 mx-auto mb-3 rounded-2xl overflow-hidden border-2 border-white dark:border-gray-800 shadow-md">
                      <Image 
                        src={member.image} 
                        alt={member.name} 
                        width={64} 
                        height={96} 
                        className="w-full h-full object-cover" 
                      />
                    </div>
                    <h3 className="text-base font-bold text-[var(--cs-blue)] mb-1">{member.name}</h3>
                    <p className="text-xs text-foreground/70">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
