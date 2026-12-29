# 用素幂分解与中国剩余定理证明 Euler 函数的乘积公式
`imp.nt-phi-product` · 推出 · strong 边 · 根 `../`

`thm.fundamental-arithmetic` 算术基本定理 + `thm.crt` 中国剩余定理（整数） + `prop.zmodn-units` 剩余类环的单位群 + `def.euler-phi` Euler 函数 + `def.prime` 素数 → `prop.euler-phi-product` Euler 函数的乘积公式

由算术基本定理，每个 $n>1$ 唯一分解为两两互素的素幂之积（不计次序）。对素数 $p$ 和正整数 $e$，从 $1$ 到 $p^e$ 恰有 $p^{e-1}$ 个数为 $p$ 的倍数；其余各数与 $p^e$ 互素：若有大于一的正公因数，按算术基本定理必含素因子，而 $p^e$ 的唯一素因子是 $p$，故 $\varphi(p^e)=p^e(1-1/p)$。把各因子相乘即得所述公式。$n=1$ 时与空积一致。
