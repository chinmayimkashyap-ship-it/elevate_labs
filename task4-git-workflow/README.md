# Task 4: Git workflow, told through a cup of chai

The project is tiny on purpose: a chai recipe and a script that prints it. The point is the Git history around it.

Run it with `node chai.js`.

## What happens in the history
1. `dev` is created from `main`.
2. `feature/stall` adds this project and the Task 6 page, then merges into `dev` by pull request.
3. `feature/ginger` and `feature/elaichi` both change the same line of `recipe.txt`.
4. Ginger merges first, so elaichi hits a real merge conflict. I resolve it by hand and keep both.
5. `dev` merges into `main`, and the release is tagged `v1.0`.

The tag `v0.9` marks `main` as it was before this task.

See the history with `git log --oneline --graph --all`.

## Interview questions

**1. What is Git?**
A distributed version control system. Every clone holds the full history, so you can commit, branch and compare offline.

**2. Difference between merge and rebase?**
Merge joins two histories and usually adds a merge commit, keeping history as it happened. Rebase replays your commits on top of another branch, giving a straight line but new commit IDs. Avoid rebasing commits others already use.

**3. What is a pull request?**
A request on a platform such as GitHub to merge one branch into another, where the changes can be reviewed, discussed and tested first.

**4. How do you resolve merge conflicts?**
Run `git status` to find the files, edit them to keep the right content, remove the `<<<<<<<`, `=======` and `>>>>>>>` markers, then `git add` and `git commit`. `git merge --abort` cancels.

**5. What are Git tags?**
Names pinned to specific commits, usually to mark releases. Annotated tags also store author, date and message.

**6. What is a Git workflow?**
An agreed way of using branches and merges, for example feature branching, Gitflow or trunk-based development.

**7. Explain git stash.**
It shelves uncommitted changes so you get a clean working directory. `git stash pop` brings them back; `git stash list` shows them. Untracked files need `-u`.

**8. What is the use of .gitignore?**
It lists files Git should not track, such as logs, build output and secrets. It does not affect files already tracked.
