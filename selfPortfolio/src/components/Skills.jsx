import {
    Monitor,
    Server,
    Database,
    Cloud,
    Brain,
    Wrench,
    Code2,
} from "lucide-react";

const iconMap = {
    Monitor,
    Server,
    Database,
    Cloud,
    Brain,
    Wrench,
};

const levelStyles = {
    Advanced: "bg-green-100 text-green-700",
    Intermediate: "bg-blue-100 text-blue-700",
    Beginner: "bg-orange-100 text-orange-700",
};

const Skills = ({ skills = [] }) => {
    return (
        <section id="skills" className="py-20 px-5 bg-gray-50">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-14">
                    <span className="text-blue-600 font-semibold tracking-wider uppercase text-sm">
                        My Expertise
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3">
                        Technical Skills
                    </h2>
                    <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
                        Technologies and tools I use to build modern, scalable and
                        high-performance applications.
                    </p>
                </div>

                <div className="flex flex-row gap-6 overflow-x-auto pb-5">
                    {skills.map((item) => {
                        const Icon = iconMap[item.icon] || Code2;

                        return (
                            <div
                                key={item.id}
                                className="bg-white rounded-2xl p-7 border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                            >
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                                        <Icon size={25} />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-800">
                                        {item.category}
                                    </h3>
                                </div>

                                <div className="flex flex-row gap-4">
                                    {item.skills?.map((skill, index) => (
                                        <div
                                            key={`${item.id}-${index}`}
                                            className="flex items-center justify-between gap-3"
                                        >
                                            <span className="text-gray-700 font-medium text-sm">
                                                {skill.name}
                                            </span>
                                            <span
                                                className={`text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap ${levelStyles[skill.level] || "bg-gray-100 text-gray-600"}`}
                                            >
                                                {skill.level}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Skills;