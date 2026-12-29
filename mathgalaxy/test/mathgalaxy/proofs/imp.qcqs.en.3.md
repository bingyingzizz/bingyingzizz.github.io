# imp.qcqs · implication · draft translation

Conversely, suppose $F$ is quasi-compact and quasi-separated. Choose an epimorphism $h_X\to F$; the kernel pair $R=h_X\times_F h_X$ is quasi-compact, so choose an epimorphism $h_U\to R$. The composite to $h_{X\times X}$ corresponds to $U\to X\times X$. By `prop.pretopos-factorization`, factor this in the original category as $U\twoheadrightarrow S\hookrightarrow X\times X$. By `prop.precanonical-mono-epi`, the Yoneda embedding preserves the epimorphism and monomorphism in this factorization. Hence factorization through $h_S$ and factorization through $R$ are both epi-mono factorizations of $h_U\to h_{X\times X}$. By uniqueness of factorization in `prop.sheaf-mono-epi-iso`, we have $h_S\cong R$ as subobjects of $h_{X\times X}$.

> continued in proofs/imp.qcqs.en.4.md
