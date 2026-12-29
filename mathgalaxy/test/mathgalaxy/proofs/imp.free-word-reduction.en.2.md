# imp.free-word-reduction · implication · draft translation

Each cancellation decreases the length by two, so the process terminates. We argue by induction on word length. If the word is reduced, there is no choice to make. Otherwise compare two possible first steps. If they delete the same pair, the remaining word has a unique final form by induction. If the pairs are disjoint, deleting either leaves the other available for deletion. Both orders lead to the same shorter word, so by induction both paths have the same final form. If the pairs overlap, the overlap must have the form $xx^{-1}x$, where $x$ may itself be a formal inverse letter. Deleting either pair leaves just $x$.

> continued in proofs/imp.free-word-reduction.en.3.md
