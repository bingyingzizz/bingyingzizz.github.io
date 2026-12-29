# imp.tensor-right-exact · implication · draft translation

**Exactness in the middle.** Write $I = \operatorname{im}(f \otimes 1)$. By functoriality of `prop.tensor-bifunctor`, $(g \otimes 1)(f \otimes 1) = (g f) \otimes 1 = 0$, so $g \otimes 1$ induces $\bar g : (M \otimes_{R} N)/I \to M_{2} \otimes_{R} N$. Construct its inverse: set $B(m_{2}, n) = [m \otimes n]$, where $g m = m_{2}$. This is well-defined: another preimage $m'$ satisfies $m - m' = f m_{1}$, $f m_{1} \otimes n \in I$. The map $B$ is biadditive and balanced ($m r$ is a preimage of $m_{2} r$), so by `prop.balanced-tensor-universal` we get $h : M_{2} \otimes_{R} N \to (M \otimes_{R} N)/I$. Both $h \bar g$ and $\bar g h$ are the identity on pure tensors, so they are mutually inverse. Hen

> continued in proofs/imp.tensor-right-exact.en.3.md
