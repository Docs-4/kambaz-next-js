import Link from "next/link";

export default function Lab1() {
  return (
    <div id="wd-lab1">
      <h2>Lab 1</h2>

      <h3>Student Info</h3>
      <p><strong>Name:</strong> Tyler Arthur</p>
      <p><strong>Section:</strong> Section 2</p>

      <h3>Links</h3>
      <ul>
        <li><Link href="/labs/lab1">Lab 1</Link></li>
        <li><Link href="/labs/lab2">Lab 2</Link></li>
        <li><Link href="/labs/lab3">Lab 3</Link></li>
        <li><Link href="/">Kambaz</Link></li>
      </ul>

      <h3>Repositories</h3>
      <ul>
        <li>
          <a href="https://github.com/YOUR_USERNAME/kambaz-next-js" target="_blank">
            Kambaz Next.js Repo
          </a>
        </li>
      </ul>

      <hr />

      <h3>HTML Examples</h3>
      <div id="wd-h-tag">
        <h4>Heading Tags</h4>
        Text documents are often broken up into several sections and subsections. Each section is usually prefaced with a short
        title or heading that attempts to summarize the topic of the section it precedes. There are 6 heading tags for different sizes;
        h1, h2, h3, h4, h5, and h6.
      </div>
      <div id="wd-p-tag">
        <h4>Paragraph Tag</h4>

        <p id="wd-p-1">
            This is the first paragraph. The paragraph tag is used to format
            vertical gaps between long pieces of text like this one.
        </p>

        <p id="wd-p-2">
            This is the second paragraph. Even though there is a deliberate
            white gap between the paragraph and above this paragraph, browsers
            render them as separate blocks because of the paragraph tag.
        </p>

        <p id="wd-p-3">
            This is the third paragraph. Wrap each paragraph with the paragraph
            tag to tell browsers to render the gaps.
        </p>
      </div>
      <div id="wd-lists">
        <h4>List Tags</h4>
        <h5>Ordered List Tag</h5>

        How to make pancakes:
        <ol id="wd-pancakes">
            <li>Mix dry ingredients.</li>
            <li>Add wet ingredients.</li>
            <li>Stir to combine.</li>
            <li>Heat a skillet.</li>
            <li>Pour batter.</li>
            <li>Flip when bubbly.</li>
            <li>Serve and enjoy.</li>
        </ol>

        My favorite recipe:
        <ol id="wd-your-favorite-recipe">
            <li>Boil water.</li>
            <li>Add pasta.</li>
            <li>Drain and serve.</li>
        </ol>
      </div>
      <h5>Unordered List Tag</h5>

      My favorite books (in no particular order)
      <ul id="wd-my-books">
        <li>Dune</li>
        <li>Lord of the Rings</li>
        <li>Ender's Game</li>
      </ul>

      Your favorite books (in no particular order)
      <ul id="wd-your-books">
        <li>The Hunger Games</li>
        <li>Harry Potter and the Order of the Phoenix</li>
        <li>Murder on the Orient Express</li>
      </ul>

      <div id="wd-tables">
        <h4>Table Tag</h4>

        <table border={1} width="100%">
            <thead>
                <tr>
                    <th>Quiz</th>
                    <th>Topic</th>
                    <th>Date</th>
                    <th>Grade</th>
                </tr>
            </thead>

            <tbody>
                <tr>
                    <td>Q1</td>
                    <td>HTML</td>
                    <td>2/3/21</td>
                    <td>85</td>
                </tr>
                <tr>
                    <td>Q2</td>
                    <td>CSS</td>
                    <td>2/10/21</td>
                    <td>90</td>
                </tr>
                <tr>
                    <td>Q3</td>
                    <td>JavaScript</td>
                    <td>2/17/21</td>
                    <td>95</td>
                </tr>
            </tbody>

            <tfoot>
                <tr>
                    <td colSpan={3}>Average</td>
                    <td>90</td>
                </tr>
            </tfoot>
        </table>
      </div>
    </div>
  );
}
