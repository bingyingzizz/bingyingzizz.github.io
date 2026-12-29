# Lax–Milgram theorem　`thm.lax-milgram`
English entry · root `../`
[in graph](../#n=thm.lax-milgram)　·　[Chinese page (authoritative)](./thm.lax-milgram.md)

- For $L(u,v)=F(v)$, $F$ must be conjugate-linear. If $F(v)=\langle z,v\rangle$, then $\langle u,Av\rangle=\langle A^*u,v\rangle$, so solve $A^*u=z$.
- For $L(v,u)=F(v)$, $F$ must be linear. If $F(v)=\langle v,z\rangle$, solve $Au=z$.

**Convention for coercivity.** Here condition (3) is called coercivity. Some references instead require $\operatorname{Re} L(x,x)\ge\delta\|x\|^2$. For example $L(x,y)=-\langle x,y\rangle$ satisfies (3) on any nonzero space but not that real-part condition. Since $|\langle y,Ay\rangle|=|\langle Ay,y\rangle|$, (3) gives exactly the operator lower bound in Brezis Proposition 11.29.

## Incoming relations and proofs

> continued in nodes/thm.lax-milgram.en.5.md
