# imp.jordan-canonical-form · implication · draft translation

thm.primary-decomposition + thm.vsbasis + def.quotient-vs ⇒ thm.jordan-canonical-form

Generalized eigenspace decomposition and nilpotent blocks $\implies$ Jordan normal form

Use the empty basis for the zero space. Otherwise by primary decomposition $V=\bigoplus_i V_i$, where $V_i=\ker(T-\lambda_iI)^{m_i}$ is invariant under $T$ and $N_i=(T-\lambda_i I)|_{V_i}$ is nilpotent.

**Choose chains layer by layer.** Fix $W=V_i$, $N=N_i$. Write $K_j=\ker N^j$ and take the least positive integer $s$ such that $K_s=W$, $K_0=0$. For $2\le j\le s$, $N$ induces an injective linear map

$$K_j/K_{j-1}\longrightarrow K_{j-1}/K_{j-2},\qquad [v]\longmapsto[Nv].$$

> continued in proofs/imp.jordan-canonical-form.en.2.md
