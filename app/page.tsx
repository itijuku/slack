import React from 'react';

export default function TermsPage() {
  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white p-8 sm:p-12 shadow-sm rounded-xl border border-gray-100">
        
        {/* タイトル */}
        <h1 className="text-3xl font-bold text-gray-900 text-center mb-10">
          りょーファンクラブ規約
        </h1>
        
        {/* 本文 */}
        <div className="space-y-8 text-gray-700 leading-relaxed text-sm sm:text-base">
          
          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">第1条（目的）</h2>
            <p>
              本規約は、りょーファンクラブ（以下「当会」）が提供するサービス（以下「サービス」）の利用に関し、当会と会員の間で適用されるルールを定めるものです。
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">第2条（会員）</h2>
            <ol className="list-decimal pl-5 space-y-1">
              <li>会員とは、本規約を承諾の上、当会が指定する手続きに従い入会を申し込み、当会が承認した個人を指します。</li>
              <li>未成年者の入会には、保護者の同意が必要となります。</li>
            </ol>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">第3条（入会手続きと年会費）</h2>
            <ol className="list-decimal pl-5 space-y-1">
              <li>会員は、入会時および継続時に、当会が定める入会金・年会費（以下「会費」）を所定の方法で支払うものとします。</li>
              <li>納入された会費は、理由の如何に関わらず返還いたしません。</li>
            </ol>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">第4条（会員資格の有効期間）</h2>
            <p>
              会員資格の有効期間は、入会承認日より1年間（または当会が別途定める期間）とし、継続手続きを行わない場合は期間満了をもって自動的に退会となります。
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">第5条（個人情報の管理）</h2>
            <p>
              当会は、取得した会員の個人情報を、当会の運営・サービス提供以外の目的に使用しません。また、法令に基づく場合を除き、第三者に開示しません。
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">第6条（禁止事項）</h2>
            <p className="mb-1">会員は、以下の行為を行ってはなりません。</p>
            <ol className="list-decimal pl-5 space-y-1">
              <li>会員証、会員番号、パスワードを第三者に譲渡・貸与する行為。</li>
              <li>当会のサービスを利用した営利目的の転売行為。</li>
              <li>アーティストまたは当会の名誉・信用を毀損する行為。</li>
            </ol>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">第7条（退会・除名）</h2>
            <ol className="list-decimal pl-5 space-y-1">
              <li>会員は、所定の退会手続きにより、いつでも退会できます。</li>
              <li>禁止事項に該当する行為を行った場合、当会は事前の通知なく会員を強制除名できるものとします。</li>
            </ol>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">第8条（免責事項）</h2>
            <p>
              当会は、通信障害、システムメンテナンス、その他の事由によりサービス提供が遅延・中断した場合でも、会員に生じた損害について一切の責任を負いません。
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">第9条（規約の変更）</h2>
            <p>
              当会は、会員の承諾なく本規約を変更できるものとし、変更後の規約は当サイト上に掲示した時点から効力を生じます。
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">第10条（管轄裁判所）</h2>
            <p>
              本規約に関する訴訟は、当会の所在地を管轄する裁判所を専属的合意管轄裁判所とします。
            </p>
          </section>

        </div>

        {/* 付則 */}
        <div className="mt-12 pt-6 border-t border-gray-200 text-right text-gray-500 text-sm">
          <p>付則</p>
          <p>本規約は、2026年4月3日より施行します。</p>
        </div>
        
      </div>
    </div>
  );
}