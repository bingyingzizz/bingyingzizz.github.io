# 用光滑扭转公式证明保紧性，再由伴随构造迹
`imp.poincare-solid` · 推出 · strong 边 · 根 `../`

`thm.smooth-duality` 光滑映射的对偶复形 + `prop.solid-shriek-laws` 固态紧支撑推前的复合与投影公式 + `thm.f-shriek-existence` 紧支撑推前的存在性 + `prop.f-shriek-base-change` 例外拉回的扭转与基变换 → `thm.poincare-solid` 固态 Serre 对偶

明）。所以扭转公式给出
$$u^*f^!M\simeq (fu)^!R\otimes^L (fu)^*M.$$
右边保任意直和，因为拉回与张量都是左伴随。限制保直和且在覆盖上联合检测等价，故 $f^!$ 保直和。于是对紧对象 $C$，
$$\operatorname{Hom}(f_!C,\bigoplus_i M_i)\cong\operatorname{Hom}(C,\bigoplus_i f^!M_i)\cong\bigoplus_i\operatorname{Hom}(f_!C,M_i).$$
这正是 $f_!C$ 的紧性。

> 续见 proofs/imp.poincare-solid.4.md
