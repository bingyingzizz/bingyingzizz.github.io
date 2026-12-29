# imp.godement-exact · implication · draft translation

**Exactness.** Families of sections specified pointwise glue uniquely, so $C^q$ is a sheaf. Sections on an open set extend by zero at the other points, so $C^q$ is flabby. A section with zero germs everywhere is zero by `prop.stalk-separated`, hence $u_q$ is monic, giving the short exact sequence
$$0\to Q^q\xrightarrow{u_q}C^q\xrightarrow{v_q}Q^{q+1}\to0.$$
Since $u_{q+1}$ is monic, $\ker d^q=\ker v_q=\operatorname{im}u_q$. When $q=0$ it is the image of $\mathcal F$. When $q>0$, the morphism $v_{q-1}$ is epic, so this is $\operatorname{im}d^{q-1}$. Thus the augmented complex is exact.

> continued in proofs/imp.godement-exact.en.3.md
