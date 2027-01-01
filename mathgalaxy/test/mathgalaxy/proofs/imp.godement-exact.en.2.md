# imp.godement-exact · implication · reviewed translation

**Exactness.** A family of sections given pointwise glues uniquely, so $C^q$ is a sheaf. A section over an open set can be extended by zero at the remaining points, so $C^q$ is flabby. A section whose germs are zero everywhere is zero by `prop.stalk-separated`, so $u_q$ is a monomorphism, giving the short exact sequence
$$0\to Q^q\xrightarrow{u_q}C^q\xrightarrow{v_q}Q^{q+1}\to0.$$
Since $u_{q+1}$ is monic, $\ker d^q=\ker v_q=\operatorname{im}u_q$. For $q=0$ this is the image of $\mathcal F$. For $q>0$, $v_{q-1}$ is an epimorphism, so it is $\operatorname{im}d^{q-1}$. Hence the augmented complex is exact.

> continued in proofs/imp.godement-exact.en.3.md
