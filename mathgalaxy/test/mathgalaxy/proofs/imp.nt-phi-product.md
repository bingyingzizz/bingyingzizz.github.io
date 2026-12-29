# 用素幂分解与中国剩余定理证明 Euler 函数的乘积公式
`imp.nt-phi-product` · 推出 · strong 边 · 根 `../`

`thm.fundamental-arithmetic` 算术基本定理 + `thm.crt` 中国剩余定理（整数） + `prop.zmodn-units` 剩余类环的单位群 + `def.euler-phi` Euler 函数 + `def.prime` 素数 → `prop.euler-phi-product` Euler 函数的乘积公式

若 $m,n$ 互素且均大于一，中国剩余定理给出两个剩余类环直积的同构，因而两个环的单位群也一一对应：直积的元素可逆当且仅当每个坐标可逆。由剩余类环单位群的计数得 $\varphi(mn)=\varphi(m)\varphi(n)$。当一个模数为一时，由定义 $\varphi(1)=1$，等式仍成立。

> 续见 proofs/imp.nt-phi-product.2.md
