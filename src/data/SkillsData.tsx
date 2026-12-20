import JavascriptOriginal from 'react-devicons/javascript/original';
import TypescriptOriginal from 'react-devicons/typescript/original';
import ReactOriginal from 'react-devicons/react/original';
import NextjsOriginal from 'react-devicons/nextjs/original';
import Html5Original from 'react-devicons/html5/original';
import Css3Original from 'react-devicons/css3/original';
import SassOriginal from 'react-devicons/sass/original';
import ReduxOriginal from 'react-devicons/redux/original';
import MaterialuiOriginal from 'react-devicons/materialui/original';
import FigmaOriginal from 'react-devicons/figma/original';
import GraphqlPlain from 'react-devicons/graphql/plain';
import NodejsPlain from 'react-devicons/nodejs/plain';
import ExpressOriginal from 'react-devicons/express/original';
import MongodbOriginal from 'react-devicons/mongodb/original';
import PostgresqlOriginal from 'react-devicons/postgresql/original';
import PythonOriginal from 'react-devicons/python/original';
import FastapiOriginal from 'react-devicons/fastapi/original';
import FirebasePlain from 'react-devicons/firebase/plain';
import JavaOriginal from 'react-devicons/java/original';
import GitOriginal from 'react-devicons/git/original';
import GithubOriginal from 'react-devicons/github/original';
import JestPlain from 'react-devicons/jest/plain';
import PostmanOriginal from 'react-devicons/postman/original';
import InsomniaOriginal from 'react-devicons/insomnia/original';
import VercelOriginal from 'react-devicons/vercel/original';
import NpmOriginalWordmark from 'react-devicons/npm/original-wordmark';
import MochaPlain from 'react-devicons/mocha/plain';
import JqueryOriginal from 'react-devicons/jquery/original';
import PlaywrightPlain from 'react-devicons/playwright/plain';
import VitejsOriginal from 'react-devicons/vitejs/original';
import VitestOriginal from 'react-devicons/vitest/original';
import WebpackOriginal from 'react-devicons/webpack/original';
import { GiWolfHead } from 'react-icons/gi';
import {
  SiAxios,
  SiChakraui,
  SiMarkdown,
  SiRadixui,
  SiShadcnui,
  SiStorybook,
  SiSwagger,
  SiTailwindcss,
} from 'react-icons/si';
import type { ClassicSkillSection } from '@/types';

export const skillsData: ClassicSkillSection[] = [
  {
    title: 'Frontend Architecture & UI',
    description:
      'Technologies for building type-safe, responsive, and high-performance user interfaces.',
    skills: [
      { name: 'HTML5', icon: <Html5Original /> },
      { name: 'CSS3', icon: <Css3Original /> },
      { name: 'JavaScript', icon: <JavascriptOriginal /> },
      { name: 'Jquery', icon: <JqueryOriginal /> },
      { name: 'TypeScript', icon: <TypescriptOriginal /> },
      { name: 'React', icon: <ReactOriginal /> },
      { name: 'Next.js', icon: <NextjsOriginal /> },
      { name: 'Tailwind CSS', icon: <SiTailwindcss /> },
      { name: 'SASS', icon: <SassOriginal /> },
      { name: 'Redux', icon: <ReduxOriginal /> },
      { name: 'Material UI', icon: <MaterialuiOriginal /> },
      { name: 'Figma', icon: <FigmaOriginal /> },
      { name: 'Axios', icon: <SiAxios /> },
      { name: 'GraphQL (Apollo)', icon: <GraphqlPlain /> },
      { name: 'Storybook', icon: <SiStorybook /> },
      { name: 'Radix', icon: <SiRadixui /> },
      { name: 'ChakraUI', icon: <SiChakraui /> },
      { name: 'Shadcn/UI', icon: <SiShadcnui /> },
    ],
  },
  {
    title: 'Backend, APIs & Databases',
    description:
      'Server-side frameworks, relational & NoSQL databases, and authentication for full-stack apps.',
    skills: [
      { name: 'Node.js', icon: <NodejsPlain /> },
      { name: 'Express.js', icon: <ExpressOriginal /> },
      { name: 'Python', icon: <PythonOriginal /> },
      { name: 'FastAPI', icon: <FastapiOriginal /> },
      { name: 'PostgreSQL', icon: <PostgresqlOriginal /> },
      { name: 'MongoDB', icon: <MongodbOriginal /> },
      { name: 'Firebase', icon: <FirebasePlain /> },
      { name: 'Java', icon: <JavaOriginal /> },
    ],
  },
  {
    title: 'Tools & Professional Workflow',
    description:
      'Complementary tools and platforms for code quality, testing, deployment, and collaboration.',
    skills: [
      { name: 'Git', icon: <GitOriginal /> },
      { name: 'GitHub', icon: <GithubOriginal /> },
      { name: 'Husky', icon: <GiWolfHead /> },
      { name: 'Vite', icon: <VitejsOriginal /> },
      { name: 'Webpack', icon: <WebpackOriginal /> },
      { name: 'Vitest', icon: <VitestOriginal /> },
      { name: 'Jest', icon: <JestPlain /> },
      { name: 'Postman', icon: <PostmanOriginal /> },
      { name: 'Insomnia', icon: <InsomniaOriginal /> },
      { name: 'Vercel', icon: <VercelOriginal /> },
      { name: 'NPM', icon: <NpmOriginalWordmark /> },
      { name: 'Mocha', icon: <MochaPlain /> },
      { name: 'Playwright', icon: <PlaywrightPlain /> },
      { name: 'Swagger', icon: <SiSwagger /> },
      { name: 'Markdown', icon: <SiMarkdown /> },
    ],
  },
];
