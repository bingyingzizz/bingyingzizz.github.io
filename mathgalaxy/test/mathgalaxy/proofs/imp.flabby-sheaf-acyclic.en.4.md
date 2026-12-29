# imp.flabby-sheaf-acyclic · implication · draft translation

**Vanishing in positive degrees.** By `thm.pushforward-enough-injectives` choose a monomorphism $A\hookrightarrow I$ into an injective sheaf and put $C=I/A$. By `prop.injective-sheaf-flabby`, $I$ is flabby, hence $C$ is flabby and $I(U)\to C(U)$ is surjective. The injective sheaf is its own injective resolution, so $H^n(U,I)=0$ for $n\ge1$. By `thm.derived-long-exact`,
$$H^1(U,A)\cong\operatorname{coker}(I(U)\to C(U))=0,\qquad H^{n+1}(U,A)\cong H^n(U,C)\quad(n\ge1).$$
Induction on $n$ simultaneously for all flabby sheaves gives part 3.

[Chinese original](./imp.flabby-sheaf-acyclic.md)
