# imp.lebesgue-outer-measure · implication · draft translation

**Measurable sets belong to the completion.** First let $A\in\mathcal M^*$ and $m^*(A)<\infty$ and take $G$ above. As $A$ is measurable and $m^*(A)$ finite, additivity gives $m^*(G\setminus A)=m(G)-m^*(A)=0$. Apply outer approximation again to $G\setminus A$ to obtain a containing Borel set $N$ with $m(N)=0$. Thus $G\setminus N\subseteq A$ and
$$A=(G\setminus N)\cup(A\cap N).$$
The first piece is Borel and the second lies in the Borel null set $N$, so $A\in\mathcal L$.

For general $A\in\mathcal M^*$, each $A\cap(-n,n]$ is measurable with outer measure at most $2n$, hence belongs to $\mathcal L$. Taking their countable union gives $A\in\mathcal L$ and therefore $\mathcal M^*=\mathcal L$.

[Chinese original](./imp.lebesgue-outer-measure.md)
