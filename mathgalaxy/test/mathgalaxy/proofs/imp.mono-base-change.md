# 用拉回的泛性质验证左消去与分解
`imp.mono-base-change` · 推出 · strong 边 · 根 `../`

`def.fibered-product` 纤维积 / 纤维余积 + `def.mono` 单态射与满态射 + `def.subobject` 子对象 → `prop.mono-base-change` 拉回保持单态射与子对象的交

记另一投影为 $p:P\to Y$。若 $qa=qb$，则 $ipa=fqa=fqb=ipb$，由 $i$ 单得 $pa=pb$。两个投影均相同，故由拉回的唯一性 $a=b$。

若 $g=qh$，则 $fg=iph$。反之若 $fg=ik$，相容对 $(k,g)$ 唯一给出 $h:T\to P$ 满足 $ph=k$、$qh=g$。因此更换同构的代表不改变可分解的箭头。两条这样的投影彼此分解，由单态射的消去律，两分解互逆。

若 $f$ 单，则 $fq$ 也单，且 $fq=ip$ 同时通过两子对象。任何共同下界都形如 $fg=ik$，故经 $fq$ 分解。这就是按因子分解排序的最大下界。
