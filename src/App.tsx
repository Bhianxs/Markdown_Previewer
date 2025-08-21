import { useState } from 'react'
import './App.css'
import ReactMarkdown from 'react-markdown'
import markdownValue from './sample.md?raw'

function App() {
  const [markdownText, setMarkdownText] = useState<string>(markdownValue)

  return (
    <>
      <div id="box-container">
        <div id="largeTextBox">
            <textarea 
              name="editor" 
              id="editor" 
              value={markdownText} 
              onChange={(e) => {setMarkdownText(e.target.value)}} 
              style={{backgroundColor:'rgba(251, 107, 134, 0.87)', color: 'white'}}
              cols={50}
              rows={30}
              >
            </textarea>
        </div>

        <div id="smallTextBox">
          <div id="preview">
            <ReactMarkdown>{markdownText}</ReactMarkdown>
          </div>
        </div>
      </div>
    </>
  )
}

export default App

/*
1st Box(Small):
 - on top of the larger box
 - allows to edit the information that will show in the larger box
 - available in react course "Create a Controlled Input"

2nd Box(Large):
 - will show the final text from the first box and styled already
 - just an output without option to edit

Remember the following shortcuts
element.classNameValue
element#idValue
element>anotherElement>andAnotherinserted
*/