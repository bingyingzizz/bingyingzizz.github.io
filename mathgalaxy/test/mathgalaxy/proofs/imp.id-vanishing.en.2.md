# imp.id-vanishing · implication · draft translation

$$\operatorname{Ext}^{n+1}_R(N,M)\cong\operatorname{Ext}^1_R(N,C^n).$$

If (4) holds, take $N=C^{n+1}$. By `thm.ext1-extensions`, the extension corresponding to $0\to C^n\to I^n\to C^{n+1}\to0$ is zero and hence splits. Then $C^n$ is a direct summand of the injective module $I^n$. By the extension property in `def.injective-module`, to extend a map into this summand, first compose it with the inclusion, extend into $I^n$, then compose with the projection. Thus $C^n$ is injective, giving (2). From (2), truncate the original resolution at $C^n$ to obtain an injective resolution of length at most $n$, returning to (1). When $n=0$, the tail is the original resolution and the truncation is $M$ itself.

[Chinese original](./imp.id-vanishing.md)
