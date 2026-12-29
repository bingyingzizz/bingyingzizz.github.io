# imp.goldstine-hahn-banach · implication · draft translation

Suppose $v\notin C$. In $C$ choose a point nearest to $v$, denoted by $p$ (by `thm.projection-convex`), and put $c=v-p\ne0$. The nearest-point property gives $\operatorname{Re}\langle w-p,c\rangle\le0$ for $w\in C$, hence
$$\sup_{w\in C}\operatorname{Re}\langle w,c\rangle\le\operatorname{Re}\langle p,c\rangle<\operatorname{Re}\langle v,c\rangle,$$
where the strict inequality follows from $\operatorname{Re}\langle v-p,c\rangle=\|c\|^2>0$. Write $\langle w,c\rangle=\sum_iw_i\bar c_i$ and put $f=\sum_i\bar c_if_i\in X^*$. Then $\sup_{x\in B_X}\operatorname{Re}f(x)\le\sup_C\operatorname{Re}\langle w,c\rangle<\operatorname{Re}\langle v,c\rangle=\operatorname{Re}\xi(f)$. 

> continued in proofs/imp.goldstine-hahn-banach.en.5.md
