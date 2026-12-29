# imp.derived-multilinear-tensor-dual · implication · draft translation

**Inductive construction.** For $n=1$, this is precisely the definition of the dual space. Suppose $n\ge2$ and write $W=V^{\otimes(n-1)}$, so $V^{\otimes n}=W\otimes_K V$. Given an $n$-linear form $f$, fix the last argument $v$ and set

$$f_v(v_1,\ldots,v_{n-1})=f(v_1,\ldots,v_{n-1},v).$$

By induction, $f_v$ extends uniquely to a linear functional on $W$, denoted by $\lambda_v$. Because $f_{av+bv'}=af_v+bf_{v'}$, uniqueness gives $\lambda_{av+bv'}=a\lambda_v+b\lambda_{v'}$. Thus

$$B:W\times V\longrightarrow K,\qquad B(w,v)=\lambda_v(w)$$

> continued in proofs/imp.derived-multilinear-tensor-dual.en.3.md
