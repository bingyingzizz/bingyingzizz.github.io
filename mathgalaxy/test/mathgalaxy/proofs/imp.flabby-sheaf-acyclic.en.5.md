# imp.flabby-sheaf-acyclic · implication · reviewed translation

**Vanishing of cohomology in positive degrees.** By `thm.pushforward-enough-injectives`, take a monomorphism $A\hookrightarrow I$ into an injective sheaf, and put $C=I/A$. By `prop.injective-sheaf-flabby`, $I$ is flabby, so $C$ is flabby and $I(U)\to C(U)$ is surjective. An injective sheaf is its own injective resolution, so $H^n(U,I)=0$ ($n\ge1$). By `thm.derived-long-exact`,
$$H^1(U,A)\cong\operatorname{coker}(I(U)\to C(U))=0,\qquad H^{n+1}(U,A)\cong H^n(U,C)\quad(n\ge1).$$
Induction on $n$, carried out for all flabby sheaves simultaneously, gives the third statement.

[Chinese original](./imp.flabby-sheaf-acyclic.md)
