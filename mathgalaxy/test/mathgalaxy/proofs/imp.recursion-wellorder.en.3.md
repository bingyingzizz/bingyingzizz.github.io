# imp.recursion-wellorder · implication · draft translation

**Extension.** If $w\in D$ and $v\prec w$, then $h_w\upharpoonright W_{<v}$ witnesses $v\in D$ and equals $h_v$ by uniqueness. Hence $h_w(v)=G(h_v)=R(v)$. This shows that $D$ is an initial segment, that $h_w=R\upharpoonright W_{<w}$, and that $R$ satisfies the recursion on $D$.

If $W\setminus D$ is nonempty, take the least $w\in W\setminus D$. Then $W_{<w}\subseteq D$, so the restriction of $R$ to this preceding segment is a local solution, contradicting $w\notin D$. Thus $F=R$ is the desired function.

The proof uses the Replacement schema to collect the unique value at each position. No set containing all possible outputs need be specified in advance.

[Chinese original](./imp.recursion-wellorder.md)
