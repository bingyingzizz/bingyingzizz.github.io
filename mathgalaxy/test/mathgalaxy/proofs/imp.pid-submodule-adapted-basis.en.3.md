# imp.pid-submodule-adapted-basis · implication · draft translation

Arrange these basis elements as columns in the $n\times m$ matrix $A$. By `thm.smith-normal-form` there exist invertible $P,Q$ such that $PAQ$ is diagonal and its nonzero diagonal entries form a divisibility chain. Since $A:R^m\to R^n$ is injective, $PAQ$ is injective, so every column must have a nonzero diagonal entry (otherwise a standard basis element belongs to the kernel), i.e. $\ell=m$. Set $y_i=P^{-1}e_i$. Since $Q$ is invertible, $P(L)=\operatorname{im}(PAQ)=\bigoplus_{i=1}^m Ra_i e_i$ and consequently $L=\bigoplus_{i=1}^m Ra_i y_i$. As $a_i\ne0$ and $R$ is an integral domain, the indicated generators are a basis. When $L=0$ take the empty basis.

[Chinese original](./imp.pid-submodule-adapted-basis.md)
