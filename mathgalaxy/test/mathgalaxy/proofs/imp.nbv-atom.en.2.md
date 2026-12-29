# imp.nbv-atom · implication · draft translation

Fix $x$ and set $I_n=(x-1/n,x]$, so $I_n\downarrow\{x\}$. By the basic properties of total variation, $|\mu_F|$ is a finite positive measure and $|\mu_F(I_n)-\mu_F(\{x\})|\le |\mu_F|(I_n\setminus\{x\})$. The right-hand side tends to zero by continuity of measure from above. By the correspondence, $\mu_F(I_n)=F(x)-F(x-1/n)$. More generally, when $x-1/n<t<x$, $|\mu_F((t,x])-\mu_F(\{x\})|\le |\mu_F|(I_n\setminus\{x\})$. Hence as $t\uparrow x$, $F(t)=F(x)-\mu_F((t,x])$ tends to $F(x)-\mu_F(\{x\})$. Taking one-sided limits of the real and imaginary parts separately gives the complex left limit.

> continued in proofs/imp.nbv-atom.en.3.md
