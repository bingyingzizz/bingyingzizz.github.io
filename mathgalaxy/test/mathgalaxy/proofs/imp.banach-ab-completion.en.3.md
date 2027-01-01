# imp.banach-ab-completion · implication · draft translation

nd has kernel $M_0$. The Cauchy property gives $\|j(x_m)-[x_n]\|=\lim_n\|x_m-x_n\|\to0$, so the image is dense.
For a Cauchy sequence $(z_m)$ in $\widehat M$, use `def.countable-choice` to choose $\|j(y_m)-z_m\|<1/m$ for each index. The triangle inequality makes $(y_m)$ a Cauchy sequence in $M$, with both $z_m$ and $j(y_m)$ converging to $[y_m]$. This proves completeness. Given `def.bounded-seminormed-ab-hom`, if $\|u(x)\|\le C\|x\|$ then $(u(x_n))$ is Cauchy in the target group. Its limit depends only on the equivalence class. Define the extension by this limit. Taking limits term by term shows it is a homomorphism and retains the bound $C$. Density and the separatedness of the target grou

> continued in proofs/imp.banach-ab-completion.en.4.md
