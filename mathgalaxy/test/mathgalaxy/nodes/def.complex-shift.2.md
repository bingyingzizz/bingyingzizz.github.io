# 复形的平移　`def.complex-shift`　·　续页（第 2 页）
[在星图里打开](../#n=def.complex-shift)　·　第 1 页 [nodes/def.complex-shift.md](./def.complex-shift.md)

## 陈述（续）
设 $\mathcal C$ 是加法范畴，$k$ 是整数。上链复形 $K$ 的 **$k$ 次平移** $K[k]$ 定义为
$$K[k]^n:=K^{n+k},\qquad d_{K[k]}^n:=(-1)^k d_K^{n+k}.$$
上链映射 $f:K\to L$ 的平移 $f[k]:K[k]\to L[k]$ 取 $f[k]^n:=f^{n+k}$，不添符号。这给出函子 $[k]:\mathcal C(\mathcal C)\to\mathcal C(\mathcal C)$，且 $[0]$ 是恒等函子，$[k][l]=[k+l]$，故每个 $[k]$ 都有逆 $[-k]$。

若 $f-g=sd_K+d_Ls$，令 $t^n=(-1)^k s^{n+k}$，则 $f[k]-g[k]=t\,d_{K[k]}+d_{L[k]}\,t$。因此平移也作用在同伦范畴 $\mathbf K(\mathcal C)$ 上，仍记为 $[k]$。

> 续见 [nodes/def.complex-shift.3.md](./def.complex-shift.3.md)
