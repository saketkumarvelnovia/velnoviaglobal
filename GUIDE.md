# How to run and change your website

You do not need to know coding. You ask Codex (inside ChatGPT) for a change in normal words, look at a preview, and approve it. The website then updates itself.

**You ask Codex → Codex prepares the change → you check the preview → you press Merge → the website updates**

## Part 1. Set up once

### 1. Connect Netlify to this GitHub repository
1. Sign in at https://app.netlify.com with the company's account.
2. New website: open https://app.netlify.com/start, choose **GitHub**, allow access, and pick **velnoviaglobal**.
   Already uploaded the site by hand? Open that project instead and go to **Project configuration → Developer settings → Continuous deployment → Repository → Link repository**.
3. Branch: **main**. The other settings fill themselves in. Press **Deploy**.

### 2. Turn on the forms
1. In the Netlify project open **Forms** and press **Enable form detection**.
2. Open **Deploys** and run **Trigger deploy** once. Forms only work after this second deploy.
3. In the form notification settings, add an email notification to **contact@velnoviaglobal.com**, then press the confirmation link that Netlify emails you.
4. Send a test through each form: manpower request, job application, recruiter, contact.
5. Attach a dummy resume to one of them. Open its link in a private browser window. If it opens without signing in, never forward those links to anyone who should not see them.

### 3. Connect the domain
1. In Netlify open **Domain management** and add **velnoviaglobal.com**.
2. In GoDaddy DNS, replace the parking record named **@** with an **A** record: `75.2.60.5`.
3. Add or change the **CNAME** record named **www** to the address Netlify shows you.
4. **Do not change the nameservers. Do not touch the MX or TXT records.** Your company email runs on them and would stop working.

It can take up to a day.

### 4. Connect Codex
1. Sign in to ChatGPT with a plan that includes Codex cloud tasks. Plus and higher plans list it; check your own plan.
2. Start a chat and choose to work in the **Cloud**. Connect GitHub when asked, and give access to **velnoviaglobal** only.
3. Create an environment for the repository. If it asks for a setup script, enter `npm ci`.

Menu names in these products change from time to time. If something looks different, ask ChatGPT where it moved.

## Part 2. Make a change

1. Open Codex, choose the **velnoviaglobal** repository, and describe the change. Say which page, and give the exact words, numbers or photos.
2. When it is finished, choose to open a **pull request**. That is a proposed change. Nothing is live yet.
3. Open the pull request on GitHub and wait for the checks:
   - **Green tick:** the checks passed.
   - **Red cross:** do not merge. Tell Codex: "The checks failed, please fix them."
4. Open the **Deploy Preview** link that Netlify adds. Look at it on your computer and on your phone.
5. Not right? Tell Codex what to change. Right? Press **Merge pull request**. The website updates in a few minutes.

### Requests you can copy

> Change the second phone number to +91 XXXXXXXXXX everywhere on the website.

> Add this question to the FAQ on the home page: "..." Answer: "..."

> On the job application form, add "Bengaluru, Hosur, Chennai" as choices for preferred job location.

> Add a section to the careers page listing these open jobs: role, city, salary, number of openings.

> Use the photo assets/photos/team.jpg on the About page. It shows our team at the Hosur site.

To add a photo, open the **assets/photos** folder on GitHub, choose **Add file → Upload files**, and create a pull request. Use a simple file name such as `team.jpg`, and keep it under 500 KB. Only use photos where the people agreed.

### Tips
- Ask for one thing at a time. It is easier to check.
- Read the facts carefully. AI can write things that sound right but are not true.
- Combine small changes before merging. On Netlify's free plan each published update uses 15 of the 300 monthly credits, about 20 updates if nothing else used credits. Previews are free. If credits run out, the website pauses until the next month.

## Part 3. If something goes wrong

**The live site looks wrong.** In Netlify open **Deploys**, choose the last good one, and press **Publish deploy**. The old version returns at once. Then ask Codex to fix the problem before you merge anything else, because the next merge publishes again.

**Form entries stopped arriving.** Look in **Forms** in Netlify first, including the spam list. Then check that the email notification is still there.

**The company email stopped.** Check that the MX and TXT records in GoDaddy were not changed.

## Part 4. Keep it safe

- Turn on two step verification for GitHub, Netlify, GoDaddy and ChatGPT.
- Keep all four accounts in the company's name.
- This code may be visible to the public. Never put passwords, resumes, candidate details or private documents in GitHub, or paste them into a Codex request.
- Do not approve a change you do not understand. Ask Codex: "Explain this change in simple words."
- Look through the form entries regularly and delete the ones you no longer need, as your privacy policy promises.
