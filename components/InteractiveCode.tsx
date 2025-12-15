"use client";

import React, { useState } from "react";
import { Copy, Terminal } from "lucide-react";
import clsx from "clsx";

const LANGUAGES = ["cURL", "Node", "Python", "Go"];

const CODE_SNIPPETS: Record<string, string> = {
  cURL: `curl "https://try.readme.io/api/v1/categories" \\
  -u API_KEY: \\
  -H "Accept: application/json"`,
  Node: `const readme = require('readme-io');

readme.auth('API_KEY');

readme.get('/categories')
  .then(response => console.log(response))
  .catch(err => console.error(err));`,
  Python: `import requests

url = "https://try.readme.io/api/v1/categories"

headers = {"Accept": "application/json"}

auth = ("API_KEY", "")

response = requests.get(url, headers=headers, auth=auth)

print(response.json())`,
  Go: `package main

import (
	"fmt"
	"net/http"
	"io/ioutil"
)

func main() {
	url := "https://try.readme.io/api/v1/categories"
	req, _ := http.NewRequest("GET", url, nil)
    // ... logic
}`,
};

export default function InteractiveCode() {
  const [activeLang, setActiveLang] = useState("Node");

  return (
    <section className="py-24 bg-[#0d1117] text-white">
      <div className="container-custom flex flex-col md:flex-row items-center gap-16">
        {/* Left Side: Text */}
        <div className="flex-1 space-y-6">
          <div className="inline-block p-2 bg-blue-500/10 rounded-lg text-blue-400">
            <Terminal size={24} />
          </div>
          <h2 className="text-4xl font-bold leading-tight">
            Sync your API definition. <br />
            <span className="text-blue-400">Automagically.</span>
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            Stop manually updating docs. Connect your GitHub repository or CI/CD
            pipeline, and ReadMe will automatically sync your OpenAPI / Swagger
            file every time you merge.
          </p>
          <button className="text-blue-400 font-bold hover:text-blue-300 hover:underline underline-offset-4 transition-all">
            Learn about syncing &rarr;
          </button>
        </div>

        {/* Right Side: Code Window */}
        <div className="flex-1 w-full max-w-xl">
          <div className="rounded-xl overflow-hidden bg-[#161b22] border border-[#30363d] shadow-2xl">
            {/* Window Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#0d1117] border-b border-[#30363d]">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
              </div>
              <div className="text-xs text-gray-500 font-mono">example.js</div>
            </div>

            {/* Language Tabs */}
            <div className="flex border-b border-[#30363d] overflow-x-auto">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang}
                  onClick={() => setActiveLang(lang)}
                  className={clsx(
                    "px-4 py-2 text-sm font-medium transition-colors border-b-2 hover:bg-[#1f242c]",
                    activeLang === lang
                      ? "border-blue-500 text-blue-400 bg-[#1f242c]"
                      : "border-transparent text-gray-400"
                  )}
                >
                  {lang}
                </button>
              ))}
            </div>

            {/* Code Content */}
            <div className="p-6 relative group">
              <button
                className="absolute top-4 right-4 p-2 rounded bg-[#30363d] text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity hover:text-white"
                title="Copy Code"
              >
                <Copy size={16} />
              </button>
              <pre className="font-mono text-sm leading-relaxed overflow-x-auto text-[#e6edf3]">
                <code>{CODE_SNIPPETS[activeLang]}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
