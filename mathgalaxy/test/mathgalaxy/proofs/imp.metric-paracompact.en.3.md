# imp.metric-paracompact · implication · draft translation

Here $d(x,D)=\inf_{z\in D}d(x,z)$ for $D\ne\emptyset$. Taking the infimum in the triangle inequality $d(x,z)\le d(x,y)+d(y,z)$ over $z\in D$ and interchanging $x,y$ gives $|d(x,D)-d(y,D)|\le d(x,y)$, so the function is continuous. When the complement is empty, $F_n=X$, which is closed as well. Thus $F_n$ is closed and $F_n\subseteq A_n$. Since $A_n$ increases and $r_n$ decreases, $F_n$ increases. Every point lies in some $A_m$, so there exists $r>0$ such that $B(x,2r)\subseteq A_m$. Choose $n\ge m$ with $r_n<r$. Then for every $y\in B(x,r)$, $d(y,X\setminus A_n)\ge r>r_n$ holds (also when the complement is empty), so $B(x,r)\subseteq F_n$, and the point lies in the interior of $F_n$.

> continued in proofs/imp.metric-paracompact.en.4.md
