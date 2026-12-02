import React from "react";
import {
  AmazonwebservicesOriginalWordmark,
  AngularjsOriginal,
  AnsibleOriginal,
  BashOriginal,
  COriginal,
  CplusplusOriginal,
  CsharpOriginal,
  Css3Original,
  DartOriginal,
  DjangoPlain,
  DjangorestPlain,
  DockerOriginalWordmark,
  DotnetcoreOriginal,
  DotNetOriginal,
  FastapiOriginal,
  FlaskOriginal,
  FlutterOriginal,
  GitlabOriginalWordmark,
  GitOriginal,
  GooglecloudOriginal,
  GoOriginal,
  Html5Original,
  JavaOriginal,
  JavascriptOriginal,
  JenkinsOriginal,
  JqueryOriginalWordmark,
  KotlinOriginal,
  KubernetesOriginalWordmark,
  LaravelOriginal,
  MicrosoftsqlserverOriginalWordmark,
  MongodbOriginal,
  MysqlOriginalWordmark,
  NextjsOriginal,
  NodejsOriginal,
  NuxtjsOriginal,
  PerlOriginal,
  PhpOriginal,
  PostgresqlOriginalWordmark,
  PrometheusOriginal,
  PythonOriginal,
  ReactOriginal,
  ReactOriginalWordmark,
  ROriginal,
  RubyOriginal,
  RustOriginal,
  SeleniumOriginal,
  SpringOriginal,
  SqlalchemyOriginalWordmark,
  SqliteOriginalWordmark,
  SwiftOriginal,
  SwiftOriginalWordmark,
  TailwindcssOriginal,
  TypescriptOriginal,
  VuejsOriginal,
  WebflowOriginal,
  WordpressOriginal,
} from "devicons-react";
import { AiFillGithub } from "react-icons/ai";
import { SiArduino, SiExpress } from "react-icons/si";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface Framework {
  value: string;
  label: string;
  icon: React.ReactNode;
}

export const allFrameworks: Framework[] = [
  { value: "REACTJS", label: "React.js", icon: <ReactOriginalWordmark size={30} color="slategrey" /> },
  { value: "NODEJS", label: "Node.js", icon: <NodejsOriginal size={30} color="slategrey" /> },
  { value: "NEXTJS", label: "Next.js", icon: <NextjsOriginal size={30} color="slategrey" /> },
  { value: "PYTHON", label: "Python", icon: <PythonOriginal size={30} color="slategrey" /> },
  { value: "DJANGO", label: "Django", icon: <DjangoPlain size={30} color="darkgreen" /> },
  { value: "DJANGOREST", label: "DjangoRestFramework", icon: <DjangorestPlain size={30} color="slategrey" /> },
  { value: "FLASK", label: "Flask", icon: <FlaskOriginal size={30} color="slategrey" /> },
  { value: "FASTAPI", label: "FastAPI", icon: <FastapiOriginal size={30} color="slategrey" /> },
  { value: "ASPDOTNET", label: "ASP.NET", icon: <DotNetOriginal size={30} color="slategrey" /> },
  { value: "TYPESCRIPT", label: "TypeScript", icon: <TypescriptOriginal size={30} color="slategrey" /> },
  { value: "JAVASCRIPT", label: "JavaScript", icon: <JavascriptOriginal size={30} color="slategrey" /> },
  { value: "CPLUSPLUS", label: "C++", icon: <CplusplusOriginal size={30} color="slategrey" /> },
  { value: "CSHARP", label: "C#", icon: <CsharpOriginal size={30} color="slategrey" /> },
  { value: "RUST", label: "Rust", icon: <RustOriginal size={30} color="slategrey" /> },
  { value: "JAVA", label: "Java", icon: <JavaOriginal size={30} color="slategrey" /> },
  { value: "PHP", label: "PHP", icon: <PhpOriginal size={30} color="slategrey" /> },
  { value: "RUBY", label: "Ruby", icon: <RubyOriginal size={30} color="slategrey" /> },
  { value: "GOLANG", label: "Go", icon: <GoOriginal size={30} color="slategrey" /> },
  { value: "SWIFT", label: "Swift", icon: <SwiftOriginal size={30} color="slategrey" /> },
  { value: "KOTLIN", label: "Kotlin", icon: <KotlinOriginal size={30} color="slategrey" /> },
  { value: "DART", label: "Dart", icon: <DartOriginal size={30} color="slategrey" /> },
  { value: "ANGULAR", label: "Angular", icon: <AngularjsOriginal size={30} color="slategrey" /> },
  { value: "VUEJS", label: "Vue.js", icon: <VuejsOriginal size={30} color="slategrey" /> },
  { value: "NUXTJS", label: "Nuxt.js", icon: <NuxtjsOriginal size={30} color="slategrey" /> },
  { value: "DOTNET", label: ".NET", icon: <DotnetcoreOriginal size={30} color="slategrey" /> },
  { value: "GITHUB", label: "Github", icon: <AiFillGithub size={30} color="slategrey" /> },
  { value: "GIT", label: "Git", icon: <GitOriginal size={30} color="slategrey" /> },
  { value: "HTML", label: "HTML5", icon: <Html5Original size={30} color="slategrey" /> },
  { value: "CSS", label: "CSS3", icon: <Css3Original size={30} color="slategrey" /> },
  { value: "SQL", label: "SQL", icon: <MicrosoftsqlserverOriginalWordmark size={30} color="slategrey" /> },
  { value: "MYSQL", label: "Mysql", icon: <MysqlOriginalWordmark size={30} color="slategrey" /> },
  { value: "POSTGRESQL", label: "Postgresql", icon: <PostgresqlOriginalWordmark size={30} color="slategrey" /> },
  { value: "SQLITE", label: "Sqlite", icon: <SqliteOriginalWordmark size={30} color="slategrey" /> },
  { value: "SQLALCHEMY", label: "Sqlalchemy", icon: <SqlalchemyOriginalWordmark size={30} color="slategrey" /> },
  { value: "MONGODB", label: "MongoDB", icon: <MongodbOriginal size={30} color="slategrey" /> },
  { value: "C", label: "C", icon: <COriginal size={30} color="slategrey" /> },
  { value: "R", label: "R", icon: <ROriginal size={30} color="slategrey" /> },
  { value: "SWIFTUI", label: "SwiftUi", icon: <SwiftOriginalWordmark size={30} color="slategrey" /> },
  { value: "BASH", label: "Bash", icon: <BashOriginal size={30} color="slategrey" /> },
  { value: "PERL", label: "Perl", icon: <PerlOriginal size={30} color="slategrey" /> },
  { value: "JQUERY", label: "JQuery", icon: <JqueryOriginalWordmark size={30} color="slategrey" /> },
  { value: "SELENIUM", label: "Selenium", icon: <SeleniumOriginal size={30} color="slategrey" /> },
  { value: "DOCKER", label: "Docker", icon: <DockerOriginalWordmark size={30} color="slategrey" /> },
  { value: "KUBERNETES", label: "Kubernetes", icon: <KubernetesOriginalWordmark size={30} color="slategrey" /> },
  { value: "JENKINS", label: "Jenkins", icon: <JenkinsOriginal size={30} color="slategrey" /> },
  { value: "GITLAB", label: "Gitlab", icon: <GitlabOriginalWordmark size={30} color="slategrey" /> },
  { value: "ANSIBLE", label: "Ansible", icon: <AnsibleOriginal size={30} color="slategrey" /> },
  { value: "PROMETHEUS", label: "Prometheus", icon: <PrometheusOriginal size={30} color="slategrey" /> },
  { value: "AWS", label: "AmazonWebServices", icon: <AmazonwebservicesOriginalWordmark size={30} color="slategrey" /> },
  { value: "GOOGLECLOUD", label: "GoogleCloud", icon: <GooglecloudOriginal size={30} color="slategrey" /> },
  { value: "EXPRESSJS", label: "ExpressJs", icon: <SiExpress size={30} color="gray" /> },
  { value: "SPRINGBOOT", label: "SpringBoot", icon: <SpringOriginal size={30} color="slategrey" /> },
  { value: "LARAVEL", label: "Laravel", icon: <LaravelOriginal size={30} color="slategrey" /> },
  { value: "FLUTTER", label: "Flutter", icon: <FlutterOriginal size={30} color="slategrey" /> },
  { value: "REACTNATIVE", label: "ReactNative", icon: <ReactOriginal size={30} color="slategrey" /> },
  { value: "TAILWINDCSS", label: "TailwindCss", icon: <TailwindcssOriginal size={30} color="slategrey" /> },
  { value: "WEBFLOW", label: "Webflow", icon: <WebflowOriginal size={30} color="slategrey" /> },
  { value: "WORDPRESS", label: "Wordpress", icon: <WordpressOriginal size={30} color="slategrey" /> },
  { value: "ARDUINO", label: "Arduino", icon: <SiArduino size={30} color="slategrey" /> },
  ...[
    { value: "ESP32", label: "ESP32", src: "/icons/esp32.png" },
    { value: "MATLAB", label: "MATLAB", src: "/icons/matlab.png" },
    { value: "RASPBERRY", label: "Raspberry Pi Pico", src: "/icons/rasberry.png" },
    { value: "IOT", label: "IoT", src: "/icons/iot.png" },
    { value: "ALTIUM", label: "Altium Designer", src: "/icons/altium.png" },
    { value: "KICAD", label: "KiCad", src: "/icons/kicad.png" },
    { value: "OPENCV", label: "OpenCV", src: "/icons/opencv.png" },
    { value: "JETSON_NANO", label: "NVIDIA Jetson Nano", src: "/icons/nvidea.png" },
    { value: "HUGGING_FACE", label: "Hugging Face", src: "/icons/huggiface.png" },
    { value: "LEROBOT", label: "LeRobot", src: "/icons/lerobot.jpg" },
    { value: "PSIM", label: "PSIM", src: "/icons/psim.png" },
    { value: "VSCODE", label: "Visual Studio Code", src: "/icons/vscode.png" },
  ].map(({ value, label, src }) => ({
    value,
    label,
    icon: (
      <img
        src={src}
        alt={label}
        className="h-[30px] w-[30px] object-contain"
      />
    ),
  })),
];

const renderSkills = (skills: Record<string, boolean>, size: number) => {
  let count = 0;

  return Object.entries(skills).map(([skill, enabled]) => {
    if (!enabled || count >= size) {
      return null;
    }

    count++;
    const framework = allFrameworks.find(({ value }) => value === skill);

    return (
      <div key={skill}>
        {framework && (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger
                aria-label={framework.label}
                className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-md bg-muted shadow-lg transition-all duration-500 hover:scale-110 hover:shadow-primary sm:h-12 sm:w-12"
              >
                {framework.icon}
              </TooltipTrigger>
              <TooltipContent className="bg-secondary text-foreground">
                {framework.label}
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        )}
      </div>
    );
  });
};

const FrameworkIcons = ({
  skills,
  size,
}: {
  skills: Record<string, boolean>;
  size: number;
}) => {
  return (
    <div className="framework-list">
      <div className="flex flex-wrap gap-3">{renderSkills(skills, size)}</div>
    </div>
  );
};

export default FrameworkIcons;