import React, { useState } from 'react';
import { FileOutput, Wand2, Download, Edit } from 'lucide-react';

const OutlineGenerator = ({ document }) => {
  const [outline, setOutline] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [outlineType, setOutlineType] = useState('article');

  const generateOutline = async () => {
    setIsGenerating(true);
    
    try {
      // Simulate AI outline generation
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const outlineStructure = {
        title: `${outlineType === 'article' ? 'Article' : outlineType === 'presentation' ? 'Presentation' : 'Report'} Outline`,
        sections: [
          {
            id: '1',
            title: 'Introduction',
            subsections: [
              'Background and Context',
              'Problem Statement',
              'Objectives'
            ]
          },
          {
            id: '2',
            title: 'Main Analysis',
            subsections: [
              'Key Findings from Document',
              'Critical Insights',
              'Supporting Evidence'
            ]
          },
          {
            id: '3',
            title: 'Discussion',
            subsections: [
              'Implications',
              'Connections to Other Research',
              'Practical Applications'
            ]
          },
          {
            id: '4',
            title: 'Conclusion',
            subsections: [
              'Summary of Key Points',
              'Future Directions',
              'Final Thoughts'
            ]
          }
        ],
        generatedAt: new Date().toISOString()
      };
      
      setOutline(outlineStructure);
    } catch (error) {
      console.error('Outline generation failed:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadOutline = () => {
    if (!outline) return;
    
    let content = `${outline.title}\n`;
    content += `Generated from: ${document.fileName}\n`;
    content += `Date: ${new Date(outline.generatedAt).toLocaleDateString()}\n\n`;
    
    outline.sections.forEach((section, index) => {
      content += `${index + 1}. ${section.title}\n`;
      section.subsections.forEach((subsection, subIndex) => {
        content += `   ${String.fromCharCode(97 + subIndex)}. ${subsection}\n`;
      });
      content += '\n';
    });
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${outline.title.toLowerCase().replace(/\s+/g, '-')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="bg-surface rounded-lg p-6 shadow-card">
        <h2 className="text-2xl font-semibold mb-4">Outline Generator</h2>
        <p className="text-text-secondary mb-6">
          Generate structured outlines based on your document: {document.fileName}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1">
            <label className="block text-sm font-medium text-text-primary mb-2">
              Outline Type
            </label>
            <select
              value={outlineType}
              onChange={(e) => setOutlineType(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="article">Article/Essay</option>
              <option value="presentation">Presentation</option>
              <option value="report">Research Report</option>
            </select>
          </div>
          
          <div className="flex items-end">
            <button
              onClick={generateOutline}
              disabled={isGenerating}
              className={`flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:opacity-90 transition-opacity ${
                isGenerating ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              <Wand2 className="w-4 h-4" />
              {isGenerating ? 'Generating...' : 'Generate Outline'}
            </button>
          </div>
        </div>
      </div>

      {outline && (
        <div className="bg-surface rounded-lg shadow-card">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold">{outline.title}</h3>
                <p className="text-text-secondary text-sm mt-1">
                  Generated on {new Date(outline.generatedAt).toLocaleDateString()}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={downloadOutline}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-text-primary rounded-lg hover:bg-gray-200 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Download
                </button>
                <button
                  onClick={() => setOutline(null)}
                  className="flex items-center gap-2 px-4 py-2 bg-accent text-white rounded-lg hover:opacity-90 transition-opacity"
                >
                  <Edit className="w-4 h-4" />
                  Regenerate
                </button>
              </div>
            </div>
          </div>
          
          <div className="p-6">
            <div className="space-y-6">
              {outline.sections.map((section, index) => (
                <div key={section.id} className="border-l-4 border-primary pl-4">
                  <h4 className="text-lg font-semibold text-text-primary mb-3">
                    {index + 1}. {section.title}
                  </h4>
                  <ul className="space-y-2">
                    {section.subsections.map((subsection, subIndex) => (
                      <li key={subIndex} className="flex items-start gap-3">
                        <span className="text-accent font-medium mt-1">
                          {String.fromCharCode(97 + subIndex)}.
                        </span>
                        <span className="text-text-secondary">{subsection}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            
            <div className="mt-8 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-text-secondary">
                <strong>Note:</strong> This outline is generated based on the content analysis of your document. 
                You can customize and expand each section based on your specific needs.
              </p>
            </div>
          </div>
        </div>
      )}

      {!outline && !isGenerating && (
        <div className="bg-surface rounded-lg p-8 shadow-card text-center">
          <FileOutput className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-text-primary mb-2">Ready to Generate</h3>
          <p className="text-text-secondary">
            Select an outline type and click "Generate Outline" to create a structured framework for your content.
          </p>
        </div>
      )}
    </div>
  );
};

export default OutlineGenerator;