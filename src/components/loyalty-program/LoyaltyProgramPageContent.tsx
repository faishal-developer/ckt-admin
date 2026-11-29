'use client';

import React, { useMemo, useState } from 'react';
import {
  CustomerLoyaltyRow,
  LoyaltyFilterTab,
  LoyaltyRulesSettings,
  LoyaltySortOption,
  LoyaltyTierConfig,
} from './types';
import {
  INITIAL_CUSTOMERS,
  INITIAL_KPI_CARDS,
  INITIAL_LOYALTY_TIERS,
  INITIAL_RULES_SETTINGS,
  INITIAL_SUMMARY_TOTALS,
} from './mockData';
import { calculateTierProgression } from './loyaltyEngine';
import { LoyaltyHeroBanner } from './LoyaltyHeroBanner';
import { LoyaltyTiersCard } from './LoyaltyTiersCard';
import { LoyaltyFilterBar } from './LoyaltyFilterBar';
import { LoyaltyCustomerTable } from './LoyaltyCustomerTable';
import { LoyaltySummaryFooter } from './LoyaltySummaryFooter';
import { LoyaltyPaginationBar } from './LoyaltyPaginationBar';
import { LoyaltyTierRulesModal } from './LoyaltyTierRulesModal';
import { LoyaltyCustomerDetailDrawer } from './LoyaltyCustomerDetailDrawer';

export const LoyaltyProgramPageContent: React.FC = () => {
  const [kpiCards] = useState(INITIAL_KPI_CARDS);
  const [tiers, setTiers] = useState<LoyaltyTierConfig[]>(INITIAL_LOYALTY_TIERS);
  const [rules, setRules] = useState<LoyaltyRulesSettings>(INITIAL_RULES_SETTINGS);
  const [customers, setCustomers] = useState<CustomerLoyaltyRow[]>(INITIAL_CUSTOMERS);
  const [summaryTotals] = useState(INITIAL_SUMMARY_TOTALS);

  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<LoyaltySortOption>('highest-value');
  const [activeTab, setActiveTab] = useState<LoyaltyFilterTab>('all');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [isRulesModalOpen, setIsRulesModalOpen] = useState(false);
  const [drawerCustomer, setDrawerCustomer] = useState<CustomerLoyaltyRow | null>(
    null
  );

  // Dynamic filter tab counts
  const tabCounts = useMemo(() => {
    const counts = {
      all: customers.length,
      Bronze: 0,
      Silver: 0,
      Gold: 0,
      Platinum: 0,
      Diamond: 0,
    };
    customers.forEach((c) => {
      if (counts[c.tier] !== undefined) {
        counts[c.tier]++;
      }
    });
    return counts;
  }, [customers]);

  // Filter & Sort
  const filteredAndSortedCustomers = useMemo(() => {
    let list = [...customers];

    // Filter by Tab
    if (activeTab !== 'all') {
      list = list.filter((c) => c.tier === activeTab);
    }

    // Filter by Search Keyword
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.phone.toLowerCase().includes(q) ||
          c.sn.toLowerCase().includes(q)
      );
    }

    // Sort
    list.sort((a, b) => {
      switch (sortBy) {
        case 'highest-value':
          return b.orderValueBDT - a.orderValueBDT;
        case 'most-orders':
          return b.totalOrders - a.totalOrders;
        case 'highest-discount':
          return b.discountGetBDT - a.discountGetBDT;
        case 'closest-rank':
          return b.nextTierProgressPercent - a.nextTierProgressPercent;
        case 'recently-upgraded':
          return b.discountPercent - a.discountPercent;
        default:
          return 0;
      }
    });

    return list;
  }, [customers, activeTab, searchTerm, sortBy]);

  // Paginated customers
  const paginatedCustomers = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredAndSortedCustomers.slice(start, start + pageSize);
  }, [filteredAndSortedCustomers, currentPage, pageSize]);

  const totalPages = Math.ceil(filteredAndSortedCustomers.length / pageSize) || 1;

  // Toggle selection
  const handleToggleSelectAll = () => {
    if (selectedIds.length === paginatedCustomers.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(paginatedCustomers.map((c) => c.id));
    }
  };

  const handleToggleSelectRow = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Save updated tiers and re-calculate customer tier progression
  const handleSaveTiersAndRules = (
    updatedTiers: LoyaltyTierConfig[],
    updatedRules: LoyaltyRulesSettings
  ) => {
    setTiers(updatedTiers);
    setRules(updatedRules);

    // Recalculate customer tier progression based on new tier spend thresholds
    setCustomers((prevCustomers) =>
      prevCustomers.map((c) => {
        const prog = calculateTierProgression(c.orderValueBDT, updatedTiers);
        return {
          ...c,
          tier: prog.tier,
          discountPercent: prog.discountPercent,
          nextTierName: prog.nextTierName,
          nextTierTargetSpendBDT: prog.nextTierTargetSpendBDT,
          nextTierProgressPercent: prog.progressPercent,
        };
      })
    );
  };

  const handleBulkExport = () => {
    const selectedCustomers = customers.filter((c) => selectedIds.includes(c.id));
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      ['SN,Name,Phone,Tier,Discount%,Orders,DiscountBDT,OrderValueBDT']
        .concat(
          selectedCustomers.map(
            (c) =>
              `${c.sn},"${c.name}","${c.phone}",${c.tier},${c.discountPercent}%,${c.totalOrders},${c.discountGetBDT},${c.orderValueBDT}`
          )
        )
        .join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'loyalty_customers_export.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full max-w-[1200px] mx-auto p-4 md:p-6 space-y-5">
      {/* Top Hero Banner & 8 KPI Grid */}
      <LoyaltyHeroBanner cards={kpiCards} />

      {/* Loyalty Tiers Distribution Card */}
      <LoyaltyTiersCard
        tiers={tiers}
        onEditTiers={() => setIsRulesModalOpen(true)}
      />

      {/* Search, Sort & Tier Filter Bar */}
      <LoyaltyFilterBar
        searchTerm={searchTerm}
        onSearchChange={(val) => {
          setSearchTerm(val);
          setCurrentPage(1);
        }}
        sortBy={sortBy}
        onSortChange={setSortBy}
        activeTab={activeTab}
        onTabChange={(tab) => {
          setActiveTab(tab);
          setCurrentPage(1);
        }}
        counts={tabCounts}
      />

      {/* Customer Loyalty Table */}
      <LoyaltyCustomerTable
        customers={paginatedCustomers}
        selectedIds={selectedIds}
        onToggleSelectAll={handleToggleSelectAll}
        onToggleSelectRow={handleToggleSelectRow}
        onViewCustomer={(cust) => setDrawerCustomer(cust)}
      />

      {/* Summary Totals Footer Bar */}
      <LoyaltySummaryFooter totals={summaryTotals} />

      {/* Bottom Pagination Bar */}
      <LoyaltyPaginationBar
        currentPage={currentPage}
        totalPages={totalPages}
        pageSize={pageSize}
        selectedCount={selectedIds.length}
        totalItems={filteredAndSortedCustomers.length}
        onPageChange={setCurrentPage}
        onPageSizeChange={(size) => {
          setPageSize(size);
          setCurrentPage(1);
        }}
        onBulkExport={handleBulkExport}
      />

      {/* Edit Tier Rules 2-Tab Modal */}
      <LoyaltyTierRulesModal
        isOpen={isRulesModalOpen}
        onClose={() => setIsRulesModalOpen(false)}
        tiers={tiers}
        rules={rules}
        onSave={handleSaveTiersAndRules}
      />

      {/* Customer Loyalty Audit Drawer */}
      <LoyaltyCustomerDetailDrawer
        customer={drawerCustomer}
        onClose={() => setDrawerCustomer(null)}
      />
    </div>
  );
};
