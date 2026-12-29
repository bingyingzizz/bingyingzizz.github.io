# imp.soft-sheaf-acyclic · implication · draft translation

**Dimension shifting.** By `thm.pushforward-enough-injectives` choose a monomorphism $A\hookrightarrow I$ into an injective sheaf. By `prop.injective-sheaf-flabby`, $I$ is flabby, and by `prop.fine-flabby-soft`, $I$ is soft. Apply the first two parts to $0\to A\to I\to I/A\to0$ to conclude $I/A$ is soft and $\Gamma(X,I)\to\Gamma(X,I/A)$ surjective. An injective sheaf is its own injective resolution, so $H^n(X,I)=0$ for $n\ge1$. By `thm.derived-long-exact` we obtain $H^1(X,A)=0$ and $H^{n+1}(X,A)\cong H^n(X,I/A)$ for $n\ge1$. Induct on $n$ simultaneously for all soft sheaves to obtain part 3.

[Chinese original](./imp.soft-sheaf-acyclic.md)
