# imp.jordan-canonical-form · implication · draft translation

**Basis and blocks.** From bottom to top, $B_1\cup\cdots\cup B_j$ is a basis of $K_j$. Modulo $K_{j-1}$ the images of $B_j$ span the quotient and are linearly independent, while the preceding layer gives the remaining spanning and independence. Set $B_{s+1}=\emptyset$. Each $v\in B_j\setminus NB_{j+1}$ starts a chain ordered as $N^{j-1}v,\ldots,Nv,v$. Since the maps between layers are injective on basis vectors, each element has at most one predecessor in the higher layer, so the chains are disjoint and exhaust all representatives. $N$ sends the first vector to zero and every subsequent one to its predecessor. Its matrix is the upper-shift block. Adding back the scalar part gives a Jordan block.

> continued in proofs/imp.jordan-canonical-form.en.4.md
