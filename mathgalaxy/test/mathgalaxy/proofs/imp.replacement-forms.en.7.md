# imp.replacement-forms · implication · draft translation

**From $\mathsf T$ and $\mathsf E$ to $\mathsf P$.** Suppose for every $d\in M$ there is at most one $b$ satisfying $\varphi(d,b)$, and take $a\in M$. If $\varphi[a]=\emptyset$, apply $\mathsf E$. Otherwise choose $d_0\in a_E$ and $b_0$ satisfying $\varphi(d_0,b_0)$, and set
$$\theta(x,y,p,v):\equiv\varphi(x,y,p)\vee\bigl(\neg\exists z\,\varphi(x,z,p)\wedge y=v\bigr),$$
assigning $v$ the value $b_0$. If $d$ originally had a corresponding $b$, that value remains the only one satisfying $\theta(d,\cdot)$. If there was none, the only value is $b_0$. Thus every $d\in a_E$ has exactly one corresponding $b$. By $\mathsf T$ we obtain $c$ satisfying $c_E=\theta[a]$. The only possible added value i

> continued in proofs/imp.replacement-forms.en.8.md
