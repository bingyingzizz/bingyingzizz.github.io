# imp.sheaf-descent · implication · draft translation

Now take $\alpha\in\operatorname{Hom}(R,F)$. By gluing on $S_U$, there exists $x\in F(X)$ such that $\alpha$ and $x$ agree on $S_U$. Choose any $g:Y\to X$ belonging to $R$; the pullback family $g^*U=(p_i:Y\times_X X_i\to Y)$ is covering. Since $g p_i$ factors through some $f_i$, we have $g p_i\in S_U$, giving
$p_i^*\alpha(g)=\alpha(gp_i)=(gp_i)^*x=p_i^*g^*x.$
Apply injectivity of the restriction map for the covering family $g^*U$ to obtain $\alpha(g)=g^*x$. This holds for every $g\in R$, so $\alpha$ is the restriction of $x$ to all of $R$. Uniqueness follows from the injectivity proved above. ∎

> continued in proofs/imp.sheaf-descent.en.8.md
