# imp.left-exact-iff-R0 · implication · draft translation

**Checking naturality.** Given $f:M\to N$, choose by `prop.injective-resolution-lift` a lift $u:I_M^\bullet\to I_N^\bullet$. The degree-zero cohomology of the two resolutions is their degree-zero kernel, with no boundaries coming from degree minus one; hence the equality induced by the lift on degree-zero cohomology gives $u^0a_M=a_N f$. By `prop.right-derived-construction`, $R^0F(f)$ is the morphism induced by $F(u^0)$ on the kernels. Thus
$$\begin{aligned}
k_N R^0F(f)\eta_M&=F(u^0)k_M\eta_M\\
&=F(u^0a_M)=F(a_N f)=k_N\eta_N F(f).
\end{aligned}$$
Cancel the monomorphism $k_N$ to get naturality. Different lifts are chain homotopic; applying an additive functor preserves the chain homotopy, so they indu

> continued in proofs/imp.left-exact-iff-R0.en.4.md
