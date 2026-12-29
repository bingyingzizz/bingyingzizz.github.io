# imp.primitive-element · implication · draft translation

If $F$ is finite, the result follows from `cor.finite-field-extension-simple` without using separability. Suppose $F$ is infinite. By the characterization of finite extensions, the finite extension $E/F$ is algebraic, so every element of $E$ is algebraic over $F$. Start with $\gamma_1=\alpha_1$. Suppose we have $\gamma_i\in E$ satisfying $F(\gamma_i)=F(\alpha_1,\ldots,\alpha_i)$, where $i<r$. Then $\gamma_i$ is algebraic over $F$ and $\alpha_{i+1}$ is separable over $F$. By `prop.primitive-element-one-separable` we can avoid finitely many exceptional values and choose $t\in F$ so that $\gamma_{i+1}=\gamma_i+t\alpha_{i+1}$ satisfies $F(\gamma_{i+1})=F(\gamma_i,\alpha_{i+1})$. By the construction of

> continued in proofs/imp.primitive-element.en.3.md
