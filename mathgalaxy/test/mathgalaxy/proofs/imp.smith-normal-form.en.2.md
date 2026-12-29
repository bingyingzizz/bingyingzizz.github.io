# imp.smith-normal-form · implication · draft translation

**Existence.** Induct on the smaller of the numbers of rows and columns. If $A=0$, take the identity matrices $I_m,I_n$ as the left and right transformations, respectively. Otherwise choose, among matrices equivalent to $A$, one matrix $B$ whose entry at $(1,1)$, denoted by $a$, generates an ideal $(a)$ maximal by inclusion among all such ideals (ascending chains of ideals in a PID stabilize: the union of the chain is principal, and its generator belongs to some member). Since $A \ne 0$, a nonzero entry can be moved to the upper-left corner by row and column interchanges, so maximality ensures $a \ne 0$.

> continued in proofs/imp.smith-normal-form.en.3.md
